import { apiHandler, validateAuthenticationWithSession } from "@/utils/api";
import type { TUser } from "@/utils/schemas/crm/user.schema";
import type { TProject } from "@/utils/schemas/projects";
import connectToCRMDatabase from "@/utils/services/mongodb/crm/main";
import connectToDatabase from "@/utils/services/mongodb/projects";
import dayjs from "dayjs";
import type { NextApiHandler } from "next";
import { z } from "zod";
import { zodTypeError } from "@/lib/zod-errors";

const GetSalesRankingQueryParams = z.object({
	type: z.enum(["current-month", "current-semester", "current-year"], {
		error: zodTypeError({ required: "Tipo de ranking é obrigatório", invalidType: "Tipo de ranking inválido" }),
	}),
	rankBy: z.enum(["sales-total-qty", "sales-total-value", "sales-total-power"], {
		error: zodTypeError({ required: "Tipo de ranking é obrigatório", invalidType: "Tipo de ranking inválido" }),
	}),
	projectTypes: z
		.string({
			error: zodTypeError({ required: "Tipos de projetos são obrigatórios", invalidType: "Tipos de projetos inválidos" }),
		})
		.transform((value) => value.split(",")),
});
export type TGetSalesRankingInput = z.infer<typeof GetSalesRankingQueryParams>;
async function getSalesRanking(params: TGetSalesRankingInput) {
	const currentDate = dayjs();
	const currentMonth = currentDate.month();
	const currentSemesterMonthStart = currentMonth < 6 ? 0 : 6;
	console.log("[INFO} [GET SALES RANKING] Params:", params);
	const PERIOD_MAP = {
		"current-month": {
			startDate: currentDate.startOf("month").subtract(3, "hours").toDate(),
			endDate: currentDate.endOf("month").subtract(3, "hours").toDate(),
		},
		"current-semester": {
			startDate: currentDate.set("month", currentSemesterMonthStart).startOf("month").toDate(),
			endDate: currentDate
				.set("month", currentSemesterMonthStart + 5)
				.endOf("month")
				.subtract(3, "hours") // Fixing timezone issue
				.toDate(),
		},
		"current-year": {
			startDate: currentDate.startOf("year").subtract(3, "hours").toDate(),
			endDate: currentDate.endOf("year").subtract(3, "hours").toDate(),
		},
	};

	const RANK_BY_MAP = {
		"sales-total-qty": {
			field: "qtdeVendida",
			sort: -1,
		},
		"sales-total-value": {
			field: "valorTotal",
			sort: -1,
		},
		"sales-total-power": {
			field: "potenciaVendida",
			sort: -1,
		},
	};
	const { startDate, endDate } = PERIOD_MAP[params.type];
	const { field, sort } = RANK_BY_MAP[params.rankBy];

	const crmDb = await connectToCRMDatabase();
	const crmCollection = crmDb.collection<TUser>("users");

	const projectsDb = await connectToDatabase();
	const projectsCollection = projectsDb.collection<TProject>("dados");

	const users = await crmCollection
		.find(
			{},
			{
				projection: {
					_id: 1,
					nome: 1,
					avatar_url: 1,
				},
			},
		)
		.toArray();
	const aggregated = (await projectsCollection
		.aggregate([
			{
				$match: {
					"contrato.status": "ASSINADO",
					tipoDeServico: { $in: params.projectTypes },
					"contrato.dataAssinatura": { $gte: startDate.toISOString(), $lte: endDate.toISOString() },
				},
			},
			{
				$group: {
					_id: "$vendedor.idCRM",
					qtdeVendida: {
						$count: {},
					},
					potenciaVendida: {
						$sum: "$sistema.potPico",
					},
					valorProjetoVendido: {
						$sum: "$sistema.valorProjeto",
					},
					valorOeMVendido: {
						$sum: "$oem.valor",
					},
					valorPadraoVendido: {
						$sum: "$padrao.valor",
					},
					valorEstruturaPersonalizadaVendido: {
						$sum: "$estruturaPersonalizada.valor",
					},
					valorSeguroVendido: {
						$sum: "$seguro.valor",
					},
					valorTotal: {
						$sum: {
							$add: [
								{ $ifNull: ["$sistema.valorProjeto", 0] },
								{ $ifNull: ["$oem.valor", 0] },
								{ $ifNull: ["$padrao.valor", 0] },
								{ $ifNull: ["$estruturaPersonalizada.valor", 0] },
								{ $ifNull: ["$seguro.valor", 0] },
							],
						},
					},
				},
			},
			{
				$sort: {
					[field]: sort,
				},
			},
			{
				$limit: 10,
			},
		])
		.toArray()) as {
		_id: string;
		qtdeVendida: number;
		potenciaVendida: number;
		valorTotal: number;
	}[];

	const ranking = aggregated.map((item, index) => {
		const equivalentUser = users.find((user) => user._id.toString() === item._id);
		const valueMap = {
			"sales-total-qty": item.qtdeVendida,
			"sales-total-value": item.valorTotal,
			"sales-total-power": item.potenciaVendida,
		};
		return {
			index: index + 1,
			name: equivalentUser?.nome || "NÃO DEFINIDO",
			avatar: equivalentUser?.avatar_url || undefined,
			value: valueMap[params.rankBy],
		};
	});

	return {
		data: {
			ranking,
		},
	};
}
export type TGetSalesRankingOutput = Awaited<ReturnType<typeof getSalesRanking>>;

const getSalesRankingHandler: NextApiHandler<TGetSalesRankingOutput> = async (req, res) => {
	await validateAuthenticationWithSession(req, res);
	const { type, rankBy, projectTypes } = req.query;

	const params = GetSalesRankingQueryParams.parse({
		type: type as unknown,
		rankBy: rankBy as unknown,
		projectTypes: projectTypes as unknown,
	});

	const data = await getSalesRanking(params);

	return res.status(200).json(data);
};

export default apiHandler({
	GET: getSalesRankingHandler,
});
