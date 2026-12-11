import { buildProjectStateQuery } from '@/lib/service-orders/project-state-filters'
import { apiHandler, validateAuthenticationWithSession } from '@/utils/api'
import { formatDateQuery } from '@/utils/methods/dates'
import {
  PersonalizedFiltersSchema,
  ServiceOrderSimplifiedProjection,
  type TServiceOrder,
  type TServiceOrderSimplifiedDTO,
} from '@/utils/schemas/service-order'
import connectToDatabase from '@/utils/services/mongodb/projects'
import createHttpError from 'http-errors'
import type { Collection, Db, Filter } from 'mongodb'
import type { NextApiHandler } from 'next'
import { z } from 'zod'
import { zodTypeError } from '@/lib/zod-errors'

export type TServiceOrdersByFiltersResult = {
  serviceOrders: TServiceOrderSimplifiedDTO[]
  serviceOrdersMatched: number
  totalPages: number
}

type PostResponse = {
  data: TServiceOrdersByFiltersResult
}

const QuerySchema = z.object({
  page: z.string({ error: zodTypeError({ required: 'Parâmetro de páginação não informado.' }) }),
})
const getServiceOrdersByPersonalizedFilters: NextApiHandler<PostResponse> = async (req, res) => {
  const PAGE_SIZE = 200
  const session = await validateAuthenticationWithSession(req, res)
  const { page } = QuerySchema.parse(req.query)

  const filters = PersonalizedFiltersSchema.parse(req.body)

  // Validating page parameter
  if (!Number.isSafeInteger(Number(page)) || Number(page) < 1) throw new createHttpError.BadRequest('Parâmetro de paginação inválido ou não informado.')

  // Defining the queries
  const nameOrQuery: Filter<TServiceOrder>[] =
    filters.name.trim().length > 0 ? [{ 'favorecido.nome': { $regex: filters.name, $options: 'i' } }, { 'favorecido.nome': filters.name }] : []
  // Match the assigned people list as well as the legacy team field, so OS filled only in "responsaveis" are not left out.
  const responsibleOrQuery: Filter<TServiceOrder>[] =
    filters.responsible.trim().length > 0
      ? (['responsaveis.nome', 'responsavel.nome'] as const).flatMap((field) => [
          { [field]: { $regex: filters.responsible, $options: 'i' } },
          { [field]: filters.responsible },
        ])
      : []
  // Name and responsible are independent filters: each one must match, not either of them.
  const textQueries: Filter<TServiceOrder>[] = [nameOrQuery, responsibleOrQuery].filter((q) => q.length > 0).map((q) => ({ $or: q }))

  const dateAndClauses: Filter<TServiceOrder>[] =
    filters.period.after && filters.period.before && filters.period.field
      ? [
          { [filters.period.field]: { $gte: formatDateQuery(filters.period.after, 'start') } } as Filter<TServiceOrder>,
          { [filters.period.field]: { $lte: formatDateQuery(filters.period.before, 'end') } } as Filter<TServiceOrder>,
        ]
      : []
  const dateQuery: Filter<TServiceOrder> = dateAndClauses.length > 0 ? { $and: dateAndClauses } : {}
  const stateQuery: Filter<TServiceOrder> = filters.state.length > 0 ? { 'localizacao.uf': { $in: filters.state } } : {}
  const cityQuery: Filter<TServiceOrder> = filters.city.length > 0 ? { 'localizacao.cidade': { $in: filters.city } } : {}
  const categoryQuery: Filter<TServiceOrder> =
    filters.category.length > 0 ? { categoria: { $in: filters.category as TServiceOrder['categoria'][] } } : {}
  const urgencyQuery: Filter<TServiceOrder> = filters.urgency.length > 0 ? { urgencia: { $in: filters.urgency as TServiceOrder['urgencia'][] } } : {}
  const statusQuery: Filter<TServiceOrder> = buildStatusQuery(filters.status)
  const authorsQuery: Filter<TServiceOrder> =
    filters.authors.length > 0 ? { 'autor.id': { $in: filters.authors as TServiceOrder['autor']['id'][] } } : {}
  const tagsQuery: Filter<TServiceOrder> = filters.tags.length > 0 ? { 'etiquetas.id': { $in: filters.tags } } : {}
  const pendingQuery: Filter<TServiceOrder> = filters.pending ? { dataEfetivacao: null } : {}
  const releasedQuery: Filter<TServiceOrder> = filters.released ? { dataLiberacao: { $ne: null } } : {}
  const notReleasedQuery: Filter<TServiceOrder> = filters.notReleased ? { dataLiberacao: null } : {}
  const topologiesQuery: Filter<TServiceOrder> =
    filters.topologies.length > 0 ? { 'detalhes.topologia': { $in: filters.topologies as TServiceOrder['detalhes']['topologia'][] } } : {}
  const roofTypesQuery: Filter<TServiceOrder> =
    filters.roofTypes.length > 0 ? { 'detalhes.tipoTelha': { $in: filters.roofTypes as TServiceOrder['detalhes']['tipoTelha'][] } } : {}
  const missingObservationsQuery: Filter<TServiceOrder> = filters.missingObservations ? { 'observacoes.descricao': { $exists: false } } : {}

  const orderByParam = filters.orderBy.field ? { [filters.orderBy.field]: filters.orderBy.direction === 'asc' ? 1 : -1 } : { _id: -1 }
  const projectStateQuery = buildProjectStateQuery(filters)
  const projectStateAndClauses =
    '$and' in projectStateQuery && Array.isArray(projectStateQuery.$and) ? (projectStateQuery.$and as Filter<TServiceOrder>[]) : []
  const combinedAndClauses: Filter<TServiceOrder>[] = [...dateAndClauses, ...projectStateAndClauses, ...textQueries]
  const query: Filter<TServiceOrder> = {
    ...stateQuery,
    ...cityQuery,
    ...tagsQuery,
    ...categoryQuery,
    ...urgencyQuery,
    ...statusQuery,
    ...authorsQuery,
    ...pendingQuery,
    ...releasedQuery,
    ...notReleasedQuery,
    ...topologiesQuery,
    ...roofTypesQuery,
    ...(combinedAndClauses.length > 0 ? { $and: combinedAndClauses } : {}),
    ...missingObservationsQuery,
  }

  const skip = PAGE_SIZE * (Number(page) - 1)
  const limit = PAGE_SIZE

  const db: Db = await connectToDatabase()
  const collection: Collection<TServiceOrder> = db.collection('ordensDeServico')

  const { serviceOrders, serviceOrdersMatched } = await getServiceOrdersByFilter({ collection, query, skip, limit, orderByParam })
  const totalPages = Math.ceil(serviceOrdersMatched / PAGE_SIZE)

  return res.status(200).json({ data: { serviceOrders, serviceOrdersMatched, totalPages } })
}

export default apiHandler({ POST: getServiceOrdersByPersonalizedFilters })

function buildStatusQuery(statuses: string[]): Filter<TServiceOrder> {
  if (statuses.length === 0) return {}

  const values = statuses.map((status) => (status === 'NÃO DEFINIDO' ? null : status))

  return { status: { $in: values as TServiceOrder['status'][] } }
}

type GetServiceOrdersByFilterParams = {
  collection: Collection<TServiceOrder>
  query: Filter<TServiceOrder>
  skip: number
  limit: number
  orderByParam: { [key: string]: number }
}
async function getServiceOrdersByFilter({ collection, query, skip, limit, orderByParam }: GetServiceOrdersByFilterParams) {
  // Native sorting allows compound indexes to serve the common Obras query.
  // Milestone dates are ISO strings; missing/null dates sort before populated dates.
  const sort = { ...orderByParam, _id: -1 } as Record<string, 1 | -1>
  const [serviceOrdersMatched, serviceOrders] = await Promise.all([
    collection.countDocuments(query),
    collection.find(query).sort(sort).skip(skip).limit(limit)
      .project<TServiceOrderSimplifiedDTO>(ServiceOrderSimplifiedProjection).toArray(),
  ])
  return { serviceOrders, serviceOrdersMatched }
}
