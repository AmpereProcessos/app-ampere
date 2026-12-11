import { z } from "zod";
import type { TProject, TProjectDTO } from "./projects";
import { AuthorSchema } from "./users";
import { zodTypeError } from "@/lib/zod-errors";

export const ServiceOrderTagSchema = z.object({
  titulo: z.string({
    error: zodTypeError({ required: "Título da tag de compra não informado.", invalidType: "Tipo não válido para o título da tag." }),
  }),
  cores: z.object({
    primaria: z.string({
      error: zodTypeError({ required: "Código da cor da etiqueta não fornecido.", invalidType: "Tipo não válido para o código de cor da etiqueta." }),
    }),
    secundaria: z.string({
      error: zodTypeError({ required: "Código da cor secundária da etiqueta não fornecido.", invalidType: "Tipo não válido para o código de cor secundária da etiqueta." }),
    }),
  }),
  dataInsercao: z.string({
    error: zodTypeError({ required: "Data de inserção da tag não informada.", invalidType: "Tipo não válido para a data de inserção." }),
  }),
});
export type TServiceOrderTag = z.infer<typeof ServiceOrderTagSchema>;
export type TServiceOrderTagDTO = TServiceOrderTag & { _id: string };

export const ServiceOrderStatusEnum = z.enum([
  "PENDENTE",
  "AGUARDANDO PLANEJAMENTO",
  "AGUARDANDO LIBERAÇÃO",
  "AGUARDANDO AGENDAMENTO",
  "AGUARDANDO EXECUÇÃO",
  "EM EXECUÇÃO",
  "CONCLUÍDA PARCIAL",
  "CONCLUÍDA",
  "CANCELADA",
  "PENDÊNCIAS",
]);
export type TServiceOrderStatus = z.infer<typeof ServiceOrderStatusEnum>;

export const ServiceOrderPendencies = z.object({
  diagramas: z
    .string({
      error: zodTypeError({ required: "Conclusão da pendência de diagramas não informada.", invalidType: "Tipo não válido para a conclusão da pendência de diagramas." }),
    })
    .optional()
    .nullable(),
  desenhos: z
    .string({
      error: zodTypeError({ required: "Conclusão da pendência de desenhos não informada.", invalidType: "Tipo não válido para a conclusão da pendência de desenhos." }),
    })
    .optional()
    .nullable(),
  mapasDeMicro: z
    .string({
      error: zodTypeError({ required: "Conclusão da pendência de mapa de micro não informada.", invalidType: "Tipo não válido para a conclusão da pendência de mapa de micro." }),
    })
    .optional()
    .nullable(),
});

const ServiceOrderCategories = z.enum([
  "MONTAGEM",
  "MANUTENÇÃO CORRETIVA",
  "MANUTENÇÃO PREVENTIVA",
  "PADRÃO",
  "ESTRUTURA",
  "OUTROS",
]); // etc

export const ServiceOrderSchema = z.object({
  descricao: z.string({
    error: zodTypeError({ required: "Descrição do serviço não informada.", invalidType: "Tipo não válido para a descrição do serviço." }),
  }),
  categoria: ServiceOrderCategories,
  status: ServiceOrderStatusEnum.optional().nullable(),
  pendencias: ServiceOrderPendencies.optional().nullable(),
  favorecido: z.object({
    nome: z.string({
      error: zodTypeError({ required: "Nome do favorecido não informado.", invalidType: "Tipo não válido para o nome do favorecido." }),
    }),
    contato: z.string({
      error: zodTypeError({ required: "Contato do favorecido não informado.", invalidType: "Tipo não válido para o contato do favorecido." }),
    }),
  }),
  idAnaliseTecnica: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID da análise técnica." }) })
    .optional()
    .nullable(),
  projeto: z.object({
    id: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do projeto." }) })
      .optional()
      .nullable(),
    identificador: z.union([z.string(), z.number()]).optional().nullable(),
    nome: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome do projeto." }) })
      .optional()
      .nullable(),
    tipo: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o tipo do projeto." }) })
      .optional()
      .nullable(),
    // Important tracking fields
    vendedorNome: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome do vendedor." }) })
      .optional()
      .nullable(),
    contratoDataAssinatura: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de assinatura do contrato." }) })
      .optional()
      .nullable(),
    compraDataPagamento: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de pagamento da compra." }) })
      .optional()
      .nullable(),
    compraEntregaDataPrevisao: z
      .string({
        error: zodTypeError({ invalidType: "Tipo não válido para a data de previsão de entrega da compra." }),
      })
      .optional()
      .nullable(),
    compraEntregaDataEfetivacao: z
      .string({
        error: zodTypeError({ invalidType: "Tipo não válido para a data de efetivação de entrega da compra." }),
      })
      .optional()
      .nullable(),
    homologacaoAcessoDataResposta: z
      .string({
        error: zodTypeError({ invalidType: "Tipo não válido para a data de resposta da homologação de acesso." }),
      })
      .optional()
      .nullable(),
    homologacaoVistoriaDataEfetivacao: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de efetivação da vistoria." }) })
      .optional()
      .nullable(),
  }),
  etiquetas: z
    .array(
      z.object({
        id: z.string({
          error: zodTypeError({ required: "ID da etiqueta inválido.", invalidType: "Tipo não válido para o ID da etiqueta." }),
        }),
        titulo: z.string({ error: zodTypeError({ required: "Titulo não válido para etiqueta." }) }),
        cores: z.object({
          primaria: z.string({
            error: zodTypeError({ required: "Código da cor da etiqueta não fornecido.", invalidType: "Tipo não válido para o código de cor da etiqueta." }),
          }),
          secundaria: z.string({
            error: zodTypeError({ required: "Código da cor secundária da etiqueta não fornecido.", invalidType: "Tipo não válido para o código de cor secundária da etiqueta." }),
          }),
        }),
      }),
    )
    .optional()
    .nullable(),
  localizacao: z.object({
    cep: z.string({ error: zodTypeError({ required: "CEP não foi informado." }) }),
    uf: z.string({ error: zodTypeError({ required: "UF não foi informada." }) }),
    cidade: z.string({ error: zodTypeError({ required: "Cidade não foi informada." }) }),
    bairro: z.string({ error: zodTypeError({ required: "Bairro não foi informado." }) }),
    endereco: z.string({ error: zodTypeError({ required: "Endereço não foi informado." }) }),
    numeroOuIdentificador: z
      .string({ error: zodTypeError({ required: "Número ou identificador não foi informado." }) })
      .optional()
      .nullable(),
    latitude: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para a latitude." }) })
      .optional()
      .nullable(),
    longitude: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para a longitude." }) })
      .optional()
      .nullable(),
    complemento: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o complemento." }) })
      .optional()
      .nullable(),
  }),
  responsavel: z.object({
    nome: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome do responsável." }) }),
    tipo: z.enum(["INTERNO", "EXTERNO"]),
  }),
  responsaveis: z.array(
    z.object({
      id: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do responsável." }) }),
      nome: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome do responsável." }) }),
      avatar_url: z
        .string({ error: zodTypeError({ invalidType: "Tipo não válido para o avatar do responsável." }) })
        .optional()
        .nullable(),
      telefone: z
        .string({ error: zodTypeError({ invalidType: "Tipo não válido para o telefone do responsável." }) })
        .optional()
        .nullable(),
      email: z
        .string({ error: zodTypeError({ invalidType: "Tipo não válido para o email do responsável." }) })
        .optional()
        .nullable(),
      dataValidacao: z
        .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de validação do responsável." }) })
        .optional()
        .nullable(),
    }),
  ),
  urgencia: z.enum(["NÃO DEFINIDO", "POUCO URGENTE", "URGENTE", "EMERGÊNCIA"], {
    error: zodTypeError({ required: "Tipo de urgência não informado.", invalidType: "Tipo não válido para o tipo de urgência." }),
  }),
  anotacoes: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para as anotações." }) })
    .optional()
    .nullable(),
  detalhes: z.object({
    amperagemPadrao: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para a amperagem padrão." }) })
      .optional()
      .nullable(),
    configuracaoMonitoramento: z
      .boolean({ error: zodTypeError({ invalidType: "Tipo não válido para a configuração de monitoramento." }) })
      .optional()
      .nullable(),
    pontoAgua: z.string({ error: zodTypeError({ invalidType: " Tipo não válido para o ponto de água." }) }),
    responsabilidadePadrao: z.enum(["NÃO SE APLICA", "AMPERE", "CLIENTE"]).optional().nullable(),
    possuiTrafo: z.boolean({ error: zodTypeError({ required: "Trafo não informado." }) }).optional().nullable(),
    senhaWifi: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para a senha Wi-Fi." }) })
      .optional()
      .nullable(),
    tipoEstrutura: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o tipo de estrutura." }) })
      .optional()
      .nullable(),
    tipoPadrao: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o tipo padrão." }) })
      .optional()
      .nullable(),
    tipoSaidaPadrao: z
      .enum(["AEREO", "SUBTERRANEO", "N/A"], {
        error: zodTypeError({ invalidType: "Tipo não válido para o tipo de saída padrão." }),
      })
      .optional()
      .nullable(),
    tipoTelha: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o tipo de telha." }) })
      .optional()
      .nullable(),
    topologia: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para a topologia." }) })
      .optional()
      .nullable(), // corrigir para duas opções
  }),
  autor: AuthorSchema,
  cobranca: z.object({
    pagador: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o pagador." }) })
      .optional()
      .nullable(),
    valor: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para o valor." }) }).optional().nullable(),
  }),
  pagamento: z.object({
    recebedor: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o recebedor." }) })
      .optional()
      .nullable(),
    valor: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o valor." }) }).optional().nullable(),
  }),
  observacoes: z.array(
    z.object({
      topico: z.string({
        error: zodTypeError({ required: "Tópico da observação não informado.", invalidType: "Tipo não válido para o tópico da observação." }),
      }),
      descricao: z.string({
        error: zodTypeError({ required: "Descrição da observação não informada.", invalidType: "Tipo não válido para a descrição da observação." }),
      }),
    }),
  ),
  equipamentos: z.object({
    disponivel: z
      .array(z.object({ descricao: z.string(), qtde: z.number().optional().nullable() }))
      .optional()
      .nullable(),
    retirada: z
      .array(z.object({ descricao: z.string(), qtde: z.number().optional().nullable() }))
      .optional()
      .nullable(),
    inversor: z.object({
      modelo: z.string().optional().nullable(),
      potencia: z.union([z.number(), z.string()]).optional().nullable(),
      qtde: z.number().optional().nullable(),
    }),
    modulos: z.object({
      modelo: z.string().optional().nullable(),
      potencia: z.union([z.number(), z.string()]).optional().nullable(),
      qtde: z.number().optional().nullable(),
    }),
  }),
  agendamento: z
    .object({
      inicio: z
        .string({ error: zodTypeError({ invalidType: "Data inválida para o início do agendamento." }) })
        .nullable()
        .optional(),
      fim: z
        .string({ error: zodTypeError({ invalidType: "Data inválida para o fim do agendamento." }) })
        .nullable()
        .optional(),
    })
    .optional()
    .nullable(),
  periodo: z.object({
    inicio: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o início do período de execução." }) })
      .optional()
      .nullable(),
    fim: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o fim do período de execução." }) })
      .optional()
      .nullable(),
    historico: z
      .array(
        z.object({
          anotacoes: z.string(),
          entrada: z.string(),
          saida: z.string(),
        }),
      )
      .optional()
      .nullable(),
  }),
  calendarioId: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do calendário." }) })
    .optional()
    .nullable(),
  googleCalendarId: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do calendário no Google." }) })
    .optional()
    .nullable(),
  googleCalendarEventId: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do evento no Google." }) })
    .optional()
    .nullable(),
  // Field I will generally use for tracking the expected delivery date of the project (if applicable) purchase
  dataPrevisaoLiberacao: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data previsão de liberação." }) })
    .optional()
    .nullable(),
  // Field I will generally use for tracking the efective delivery date of the project (if applicable) purchase
  dataLiberacao: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de liberação." }) })
    .optional()
    .nullable(),
  dataEfetivacao: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de efetivação." }) })
    .datetime()
    .optional()
    .nullable(),
  dataInsercao: z.string({
    error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo não válido para a data de inserção." }),
  }), // fix undefined
});
export const SERVICE_ORDERS_COLLECTION_NAME = "ordensDeServico";

export type TServiceOrder = z.infer<typeof ServiceOrderSchema>;
export type TServiceOrderDTO = TServiceOrder & { _id: string };

export type TServiceOrderSimplified = Pick<
  TServiceOrder,
  | "status"
  | "descricao"
  | "favorecido"
  | "projeto"
  | "categoria"
  | "urgencia"
  | "localizacao"
  | "etiquetas"
  | "responsavel"
  | "responsaveis"
  | "googleCalendarEventId"
  | "agendamento"
  | "autor"
  | "dataPrevisaoLiberacao"
  | "dataLiberacao"
  | "dataEfetivacao"
  | "dataInsercao"
> & {
  periodo: {
    fim: TServiceOrder["periodo"]["fim"];
    inicio: TServiceOrder["periodo"]["inicio"];
  };
  detalhes: {
    tipoTelha: TServiceOrder["detalhes"]["tipoTelha"];
  };
  equipamentos: {
    inversor: TServiceOrder["equipamentos"]["inversor"];
    modulos: TServiceOrder["equipamentos"]["modulos"];
  };
};
export type TServiceOrderSimplifiedDTO = TServiceOrderSimplified & { _id: string };
export const ServiceOrderSimplifiedProjection = {
  _id: 1,
  status: 1,
  descricao: 1,
  favorecido: 1,
  projeto: 1,
  categoria: 1,
  urgencia: 1,
  localizacao: 1,
  responsavel: 1,
  responsaveis: 1,
  googleCalendarEventId: 1,
  agendamento: 1,
  etiquetas: 1,
  "periodo.inicio": 1,
  "periodo.fim": 1,
  "detalhes.tipoTelha": 1,
  "equipamentos.inversor": 1,
  "equipamentos.modulos": 1,
  autor: 1,
  dataPrevisaoLiberacao: 1,
  dataLiberacao: 1,
  dataEfetivacao: 1,
  dataInsercao: 1,
};

const PersonalizedFieldFilters = z.enum(
  [
    "dataInsercao",
    "dataPrevisaoLiberacao",
    "dataLiberacao",
    "dataEfetivacao",
    "periodo.inicio",
    "periodo.fim",
    "projeto.contratoDataAssinatura",
    "projeto.compraDataPagamento",
    "projeto.compraEntregaDataPrevisao",
    "projeto.compraEntregaDataEfetivacao",
    "projeto.homologacaoAcessoDataResposta",
    "projeto.homologacaoVistoriaDataEfetivacao",
  ],
  {
    error: zodTypeError({ required: "Tipo não válido para o campo de filtro de período.", invalidType: "Tipo não válido para o campo de filtro de período." }),
  },
);
export const ServiceOrderProjectStateSchema = z.enum([
  "paid", "unpaid", "approved", "not-approved",
  "delivered", "not-delivered", "inspected", "not-inspected",
]);
export type TServiceOrderProjectState = z.infer<typeof ServiceOrderProjectStateSchema>;

export const PersonalizedFiltersSchema = z.object({
  projectStates: z.array(ServiceOrderProjectStateSchema).default([]),
  page: z.number({
    error: zodTypeError({ required: "Página não informada.", invalidType: "Tipo não válido para a página." }),
  }),
  name: z.string({
    error: zodTypeError({ required: "Filtro de nome da ordem de serviço não informado.", invalidType: "Tipo não válido para o filtro de nome da ordem de serviço." }),
  }),
  responsible: z.string({
    error: zodTypeError({ required: "Filtro de responsável não informado.", invalidType: "Tipo não válido para o filtro de responsável." }),
  }),
  tags: z.array(
    z.string({
      error: zodTypeError({ required: "Tag de filtro não informada.", invalidType: "Tipo não válido para tag de filtro." }),
    }),
    {
      error: zodTypeError({ required: "Lista de tags de filtro não informada.", invalidType: "Tipo não válido para lista de tags de filtro." }),
    },
  ),
  state: z.array(
    z.string({
      error: zodTypeError({ required: "Estado de filtro não informada.", invalidType: "Tipo não válido para estado de filtro." }),
    }),
    {
      error: zodTypeError({ required: "Lista de estados de filtro não informada.", invalidType: "Tipo não válido para lista de estados de filtro." }),
    },
  ),
  city: z.array(
    z.string({
      error: zodTypeError({ required: "Cidade de filtro não informada.", invalidType: "Tipo não válido para cidade de filtro." }),
    }),
    {
      error: zodTypeError({ required: "Lista de cidades de filtro não informada.", invalidType: "Tipo não válido para lista de cidades de filtro." }),
    },
  ),
  category: z.array(
    z.string({
      error: zodTypeError({ required: "Categoria de filtro não informada.", invalidType: "Tipo não válido para categoria de filtro." }),
    }),
    {
      error: zodTypeError({ required: "Lista de categorias de filtro não informada.", invalidType: "Tipo não válido para lista de categorias de filtro." }),
    },
  ),
  urgency: z.array(
    z.string({
      error: zodTypeError({ required: "Urgência de filtro não informada.", invalidType: "Tipo não válido para urgência de filtro." }),
    }),
    {
      error: zodTypeError({ required: "Lista de urgências de filtro não informada.", invalidType: "Tipo não válido para lista de urgências de filtro." }),
    },
  ),
  status: z.array(
    z.string({
      error: zodTypeError({ required: "Status de filtro não informado.", invalidType: "Tipo não válido para status de filtro." }),
    }),
    {
      error: zodTypeError({ required: "Lista de status de filtro não informada.", invalidType: "Tipo não válido para lista de status de filtro." }),
    },
  ),
  authors: z.array(
    z.string({
      error: zodTypeError({ required: "Autor de filtro não informada.", invalidType: "Tipo não válido para Autor de filtro." }),
    }),
    {
      error: zodTypeError({ required: "Lista de autores de filtro não informada.", invalidType: "Tipo não válido para lista de autores de filtro." }),
    },
  ),
  topologies: z.array(
    z.string({
      error: zodTypeError({ required: "Topologia de filtro não informada.", invalidType: "Tipo não válido para topologia de filtro." }),
    }),
  ),
  roofTypes: z.array(
    z.string({
      error: zodTypeError({ required: "Tipo de telha de filtro não informada.", invalidType: "Tipo não válido para tipo de telha de filtro." }),
    }),
  ),
  period: z.object({
    after: z
      .string({
        error: zodTypeError({ required: "Filtro de depois de não informado.", invalidType: "Tipo não válido para o filtro de depois de." }),
      })
      .optional()
      .nullable(),
    before: z
      .string({
        error: zodTypeError({ required: "Filtro de antes de não informado.", invalidType: "Tipo não válido para o filtro de antes de." }),
      })
      .optional()
      .nullable(),
    field: PersonalizedFieldFilters.optional().nullable(),
  }),
  orderBy: z.object({
    direction: z.enum(["asc", "desc"]).optional().nullable(),
    field: PersonalizedFieldFilters.optional().nullable(),
  }),
  projectEquipmentDelivered: z.boolean({
    error: zodTypeError({ required: "Filtro de equipamentos entregues não informado.", invalidType: "Tipo não válido para filtro de equipamentos entregues." }),
  }),
  projectEquipmentNotDelivered: z.boolean({
    error: zodTypeError({ required: "Filtro de equipamentos não entregues não informado.", invalidType: "Tipo não válido para filtro de equipamentos não entregues." }),
  }),
  projectHomologationApproved: z.boolean({
    error: zodTypeError({ required: "Filtro de homologação aprovada não informado.", invalidType: "Tipo não válido para filtro de homologação aprovada." }),
  }),
  pending: z.boolean({
    error: zodTypeError({ required: "Filtro de somente pendentes não informado.", invalidType: "Tipo não válido para filtro de somente pendentes." }),
  }),
  notReleased: z.boolean({
    error: zodTypeError({ required: "Filtro de somente não liberados não informado.", invalidType: "Tipo não válido para filtro de somente não liberados." }),
  }),
  released: z.boolean({
    error: zodTypeError({ required: "Filtro de somente liberados não informado.", invalidType: "Tipo não válido para filtro de somente liberados." }),
  }),
  missingObservations: z.boolean({
    error: zodTypeError({ required: "Filtro de somente observações ausentes não informado.", invalidType: "Tipo não válido para filtro de somente observações ausentes." }),
  }),
});
export type TPersonalizedServiceOrderFilter = z.infer<typeof PersonalizedFiltersSchema>;

export const ServiceOrderProjectProjection = {
  nomeDoContrato: 1,
  qtde: 1,
  cpf_cnpj: 1,
  telefone: 1,
  tipoDeServico: 1,
  cep: 1,
  uf: 1,
  cidade: 1,
  bairro: 1,
  logradouro: 1,
  numeroResidencia: 1,
  produtos: 1,
  sistema: 1,
  "oem.qtdeModulos": 1,
  "oem.qtdeInversores": 1,
  servicos: 1,
  vendedor: 1,
  "compra.kitInfo": 1,
  "homologacao.acesso.dataResposta": 1,
  "homologacao.vistoria.dataEfetivacao": 1,
  "material.materialFaltante": 1,
  "obra.entrada": 1,
  "obra.saida": 1,
  "obra.statusDaObra": 1,
  "obra.equipeResp": 1,
  "obra.observacoes": 1,
  "obra.pendencias": 1,
  "obra.responsaveis": 1,
  idVisitaTecnica: 1,
  idOrdemServico: 1,
  alocacoes: 1,
};

export type TServiceOrderProject = Pick<
  TProjectDTO,
  | "_id"
  | "qtde"
  | "nomeDoContrato"
  | "cpf_cnpj"
  | "telefone"
  | "tipoDeServico"
  | "cep"
  | "uf"
  | "cidade"
  | "bairro"
  | "logradouro"
  | "numeroResidencia"
  | "produtos"
  | "sistema"
  | "servicos"
  | "idVisitaTecnica"
  | "idOrdemServico"
  | "alocacoes"
> & {
  oem?: Pick<TProject["oem"], "qtdeModulos" | "qtdeInversores">;
  vendedor: TProject["vendedor"];
  compra: {
    kitInfo: TProject["compra"]["kitInfo"];
    previsaoEntrega: TProject["compra"]["previsaoEntrega"];
    dataEntrega: TProject["compra"]["dataEntrega"];
    dataPagamento: TProject["compra"]["dataPagamento"];
  };
  homologacao: {
    acesso: {
      dataResposta: TProject["homologacao"]["acesso"]["dataResposta"];
    };
    vistoria: {
      dataEfetivacao: TProject["homologacao"]["vistoria"]["dataEfetivacao"];
    };
  };
  material: {
    materialFaltante: TProject["material"]["materialFaltante"];
  };
  obra: {
    entrada: TProject["obra"]["entrada"];
    saida: TProject["obra"]["saida"];
    statusDaObra: TProject["obra"]["statusDaObra"];
    equipeResp: TProject["obra"]["equipeResp"];
    responsaveis: TProject["obra"]["responsaveis"];
    observacoes: TProject["obra"]["observacoes"];
    pendencias: TProject["obra"]["pendencias"];
  };
  padrao: TProject["padrao"];
};
export type TServiceOrderProjectDTO = TServiceOrderProject & { _id: string };

export type TServiceOrderWithProjectDTO = TServiceOrderDTO & {
  projetoDados: TServiceOrderProjectDTO | null;
};
