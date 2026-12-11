import { ObjectId } from "mongodb";
import z from "zod";
import { zodTypeError } from "@/lib/zod-errors";
const r = [
  "DOCUMENTOS",
  "CONTRATOS",
  "PROJETOS",
  "EQUIPAMENTOS",
  "ANÁLISE TÉCNICA",
  "HOMOLOGAÇÃO",
  "EXECUÇÃO",
];
const GeneralFileReferenceSchema = z.object({
  idCliente: z.string().optional().nullable(),
  idOportunidade: z.string().optional().nullable(),
  idProjeto: z.string({}).optional().nullable(),
  idAnaliseTecnica: z.string().optional().nullable(),
  idHomologacao: z.string().optional().nullable(),
  idCompra: z.string().optional().nullable(),
  idTransporte: z.string().optional().nullable(),
  idReceita: z.string().optional().nullable(),
  idDespesa: z.string().optional().nullable(),
  idOrdemServico: z.string().optional().nullable(),
  idParceiro: z.string().optional().nullable(),
  idChamado: z.string().optional().nullable(),
  titulo: z.string(),
  categorias: z.array(z.string()).optional().nullable(),
  formato: z.string(),
  url: z.string(),
  tamanho: z.number().optional().nullable(),
  autor: z.object({
    id: z.string(),
    nome: z.string(),
    avatar_url: z.string().optional().nullable(),
  }),
  dataExclusao: z.string().datetime().optional().nullable(),
  autorIdExclusao: z.string().optional().nullable(),

  dataInsercao: z.string().datetime(),
});

export const InsertFileReferenceSchema = z.object({
  idOportunidade: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a referência de oportunidade." }) })
    .optional()
    .nullable(),
  idCliente: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a referência de cliente." }) })
    .optional()
    .nullable(),
  idProjeto: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a referência de projeto." }) })
    .optional()
    .nullable(),
  idCompra: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a referência de compra." }) })
    .optional()
    .nullable(),
  idTransporte: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a referência de transporte." }) })
    .optional()
    .nullable(),
  idReceita: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a referência de receita." }) })
    .optional()
    .nullable(),
  idDespesa: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a referência de despesa." }) })
    .optional()
    .nullable(),
  idOrdemServico: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a referência da ordem de serviço." }) })
    .optional()
    .nullable(),
  idParceiro: z
    .string({
      error: zodTypeError({ required: "Referência a parceiro não informada.", invalidType: "Tipo não válida para referência a parceiro." }),
    })
    .optional()
    .nullable(),
  idAnaliseTecnica: z
    .string({
      error: zodTypeError({ required: "Referência de análise técnica não informada.", invalidType: "Tipo não válido para a referência de análise técnica." }),
    })
    .optional()
    .nullable(),
  idHomologacao: z
    .string({
      error: zodTypeError({ required: "Referência de homologação não informada.", invalidType: "Tipo não válido para a referência de homologação." }),
    })
    .optional()
    .nullable(),
  idChamado: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a referência de chamado." }) })
    .optional()
    .nullable(),
  titulo: z
    .string({
      error: zodTypeError({ required: "Titulo do arquivo não informado.", invalidType: "Tipo não válido para titulo do arquivo." }),
    })
    .min(2, "É necessário que o titulo do arquivo tenha ao menos 2 caracteres."),
  categorias: z
    .array(z.string({ error: zodTypeError({ invalidType: "Tipo não válido para a categoria." }) }))
    .optional()
    .nullable(),

  formato: z.string({
    error: zodTypeError({ required: "Formato do arquivo não informado.", invalidType: "Tipo não válido para o formato do arquivo." }),
  }),
  url: z.string({
    error: zodTypeError({ required: "URL do arquivo não informada.", invalidType: "Tipo válido para a URL do arquivo." }),
  }),
  tamanho: z.number().optional().nullable(),
  autor: z.object({
    id: z.string({
      error: zodTypeError({ required: "ID do criador do arquivo não informado.", invalidType: "Tipo não válido para id do criador do arquivo." }),
    }),
    nome: z.string({
      error: zodTypeError({ required: "Nome do criador do arquivo não informado.", invalidType: "Tipo não válido para nome do criador do arquivo." }),
    }),
    avatar_url: z.string().optional().nullable(),
  }),
  dataExclusao: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para data de exclusão." }) })
    .datetime({ message: "Tipo não válido para data de exclusão." })
    .optional()
    .nullable(),
  autorIdExclusao: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para o autor da exclusão." }) })
    .optional()
    .nullable(),

  dataInsercao: z.string().datetime(),
});

const FileReferenceEntitySchema = z.object({
  _id: z.instanceof(ObjectId),
  idCliente: z.string().optional().nullable(),
  idOportunidade: z.string().optional().nullable(),
  idAnaliseTecnica: z.string().optional().nullable(),
  idHomologacao: z.string().optional().nullable(),
  idProjeto: z.string().optional().nullable(),
  idCompra: z.string().optional().nullable(),
  idTransporte: z.string().optional().nullable(),
  idReceita: z.string().optional().nullable(),
  idDespesa: z.string().optional().nullable(),
  idOrdemServico: z.string().optional().nullable(),
  idParceiro: z.string().optional().nullable(),
  idChamado: z.string().optional().nullable(),
  titulo: z.string(),
  categorias: z
    .array(z.string({ error: zodTypeError({ invalidType: "Tipo não válido para a categoria." }) }))
    .optional()
    .nullable(),
  formato: z.string(),
  url: z.string(),
  tamanho: z.number().optional().nullable(),
  autor: z.object({
    id: z.string(),
    nome: z.string(),
    avatar_url: z.string().optional().nullable(),
  }),
  dataExclusao: z.string().datetime().optional().nullable(),
  autorIdExclusao: z.string().optional().nullable(),

  dataInsercao: z.string().datetime(),
});

export type TFileReference = z.infer<typeof GeneralFileReferenceSchema>;

export type TFileReferenceEntity = z.infer<typeof FileReferenceEntitySchema>;

export type TFileReferenceDTO = TFileReference & { _id: string };

export type TFileHolder = { [key: string]: File | string | null };

export const FileReferencesQueryParamsSchema = z.object({
  clientId: z
    .string({ error: zodTypeError({ invalidType: "Tipo inválido para referência de cliente." }) })
    .optional()
    .nullable(),
  opportunityId: z
    .string({ error: zodTypeError({ invalidType: "Tipo inválido para referência de oportunidade." }) })
    .optional()
    .nullable(),
  analysisId: z
    .string({ error: zodTypeError({ invalidType: "Tipo inválido para referência de análise técnica." }) })
    .optional()
    .nullable(),
  homologationId: z
    .string({ error: zodTypeError({ invalidType: "Tipo inválido para referência de homologação." }) })
    .optional()
    .nullable(),
  projectId: z
    .string({ error: zodTypeError({ invalidType: "Tipo inválido para referência de projeto." }) })
    .optional()
    .nullable(),
  purchaseId: z
    .string({ error: zodTypeError({ invalidType: "Tipo inválido para referência de compra." }) })
    .optional()
    .nullable(),
  transportId: z
    .string({ error: zodTypeError({ invalidType: "Tipo inválido para referência de transporte." }) })
    .optional()
    .nullable(),
  revenueId: z
    .string({ error: zodTypeError({ invalidType: "Tipo inválido para referência de receita." }) })
    .optional()
    .nullable(),
  serviceOrderId: z
    .string({ error: zodTypeError({ invalidType: "Tipo inválido para referência de ordem de serviço." }) })
    .optional()
    .nullable(),
  callId: z
    .string({ error: zodTypeError({ invalidType: "Tipo inválido para referência de chamado." }) })
    .optional()
    .nullable(),
});

export type TFileReferencesQueryParams = z.infer<typeof FileReferencesQueryParamsSchema>;
