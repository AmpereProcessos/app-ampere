import { z } from "zod";
import type { TProject, TProjectDTO } from "./projects";
import { AuthorSchema } from "./users";
import type { TMaterialUpdateRegistryDTO } from "./material-updates-registry";
import { zodTypeError } from "@/lib/zod-errors";

const PurchaseStatus = z.enum(
  [
    "PENDENTE",
    "ALMOXARIFADO",
    "EM COTAÇÃO",
    "AGUARDANDO APROVAÇÃO",
    "AGUARDANDO NOTA FUTURA",
    "AGUARDANDO PAGAMENTO",
    "AGUARDANDO SEPARAÇÃO",
    "AGUARDANDO FATURAMENTO",
    "AGUARDANDO ENTREGA",
    "PENDÊNCIAS",
    "CONCLUÍDA",
  ],
  {
    error: zodTypeError({ required: "Status da compra não informado.", invalidType: "Tipo não válido para o status da compra." }),
  },
);
export const PurchaseDeliveryStatus = z.enum(
  ["AGUARDANDO COMPRA", "AGUARDANDO DESPACHE", "EM ROTA", "ENTREGUE"],
  {
    error: zodTypeError({ required: "Status da entrega não informado.", invalidType: "Tipo não válido para o status de entrega." }),
  },
);

const PurchaseProject = z.object({
  id: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do projeto." }) })
    .optional()
    .nullable(),
  nome: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome do projeto." }) })
    .optional()
    .nullable(),
});

export const PurchaseCompositionItemCategoryEnum = z.enum(
  ["MÓDULO", "INVERSOR", "INSUMO", "ESTRUTURA", "PADRÃO", "OUTROS"],
  {
    error: zodTypeError({ required: "Categoria do item de composição da compra não informada.", invalidType: "Tipo não válido para a categoria do item de composição da compra." }),
  },
);
const PurchaseCompositionItemSchema = z.object({
  materialId: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do material." }) })
    .optional()
    .nullable(),
  materialImagemUrl: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a imagem do material." }) })
    .optional()
    .nullable(),
  // Deprecated: not using alocator ids
  alocadorOrigemId: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do alocador de origem." }) })
    .optional()
    .nullable(),
  alocadorDestinoId: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do alocador de destino." }) })
    .optional()
    .nullable(),
  dataAlocacao: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de alocação." }) })
    .optional()
    .nullable(),
  qtdeAlocada: z
    .number({ error: zodTypeError({ invalidType: "Tipo não válido para a quantidade alocada." }) })
    .optional()
    .nullable(),
  categoria: PurchaseCompositionItemCategoryEnum,
  descricao: z.string({
    error: zodTypeError({ required: "Descrição do item de composição da compra não informada.", invalidType: "Tipo não válido para a descrição do item de composição da compra." }),
  }),
  unidade: z.string({
    error: zodTypeError({ required: "Unidade do item de composição da compra não informada.", invalidType: "Tipo não válido para a unidade do item de composição da compra." }),
  }),
  valor: z.number({
    error: zodTypeError({ required: "Valor do item de composição da compra não informado.", invalidType: "Tipo não válido para o valor do item de composição da compra." }),
  }),
  qtde: z.number({
    error: zodTypeError({ required: "Quantidade do item de composição da compra não informada.", invalidType: "Tipo não válido para a quantidade do item de composição da compra." }),
  }),
  // Data for billing purposes
  unidadeFaturamento: z
    .string({
      error: zodTypeError({ invalidType: "Tipo não válido para a unidade de faturamento do item de composição da compra." }),
    })
    .optional()
    .nullable(),
  valorFaturamento: z
    .number({
      error: zodTypeError({ invalidType: "Tipo não válido para o valor de faturamento do item de composição da compra." }),
    })
    .optional()
    .nullable(),
  qtdeFaturamento: z
    .number({
      error: zodTypeError({ invalidType: "Tipo não válido para a quantidade de faturamento do item de composição da compra." }),
    })
    .optional()
    .nullable(),
  fatorConversao: z
    .number({
      error: zodTypeError({ invalidType: "Tipo não válido para o fator de conversão do item de composição da compra." }),
    })
    .optional()
    .nullable(),
});

export const PurchaseUpdateItemSchema = z.object({
  data: z
    .string({
      error: zodTypeError({ required: "Data da atualização não informada.", invalidType: "Tipo inválido para a data de atualização." }),
    })
    .datetime({ message: "Formato inválido para a data da atualização." }),
  descricao: z.string({
    error: zodTypeError({ required: "Descrição da atualização não informada.", invalidType: "Tipo não válido para a descrição da atualização." }),
  }),
  autor: AuthorSchema,
});

export const PurchaseControlCompositionKitSchema = z.object({
  titulo: z.string({
    error: zodTypeError({ required: "Título do kit de composição de compra não informado.", invalidType: "Tipo do título do kit de composição não informado." }),
  }),
  itens: z.array(
    PurchaseCompositionItemSchema.pick({
      categoria: true,
      materialId: true,
      descricao: true,
      unidade: true,
      qtde: true,
    }),
  ),
  dataInsercao: z.string({
    error: zodTypeError({ required: "Data de inserção do kit de composição de compra não informado.", invalidType: "Tipo não válido para a data de inserção do kit de composição de compra." }),
  }),
});
export type TPurchaseControlCompositionKit = z.infer<typeof PurchaseControlCompositionKitSchema>;
export type TPurchaseControlCompositionKitDTO = TPurchaseControlCompositionKit & { _id: string };

export const GeneralPurchaseControlSchema = z.object({
  revisao: z.number().int().nonnegative().optional(),
  status: PurchaseStatus,
  registrosStatus: z
    .record(
      z.string(),
      z.object({
        entrada: z
          .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de entrada no status." }) })
          .datetime({ message: "Formato inválido para a data de entrada no status." })
          .optional()
          .nullable(),
        saida: z
          .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de saída no status." }) })
          .datetime({ message: "Formato inválido para a data de saída no status." })
          .optional()
          .nullable(),
      }),
    )
    .optional()
    .nullable(),
  titulo: z.string({
    error: zodTypeError({ required: "Título do registro de compra não informado.", invalidType: "Tipo não válido para o título da compra." }),
  }),
  anotacoes: z.string({
    error: zodTypeError({ required: "Anotações da compra não informadas.", invalidType: "Tipo não válido para anotações da compra." }),
  }),
  projeto: PurchaseProject,
  etiquetas: z.array(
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
  ),
  atualizacoes: z.array(PurchaseUpdateItemSchema, {
    error: zodTypeError({ required: "Lista de atualizações da compra não informado.", invalidType: "Tipo não válido para lista de atualizações da compra." }),
  }),
  totalPrevisto: z
    .number({
      error: zodTypeError({ required: "Total da compra não informado.", invalidType: "Tipo não válido para o valor total da compra." }),
    })
    .optional()
    .nullable(),
  liberacao: z.object({
    data: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de liberação." }) })
      .optional()
      .nullable(),
    autor: z.object({
      id: z
        .string({
          error: zodTypeError({ required: "ID de referência do autor da liberação não fornecido.", invalidType: "Tipo não válido para o ID do autor da liberação." }),
        })
        .optional()
        .nullable(),
      nome: z
        .string({
          error: zodTypeError({ required: "Nome do autor da liberação não fornecido.", invalidType: "Tipo não válido para o nome do autor da liberação." }),
        })
        .optional()
        .nullable(),
      avatar_url: z
        .string({ error: zodTypeError({ invalidType: "Avatar do autor da liberação não fornecido." }) })
        .optional()
        .nullable(),
    }),
  }),
  composicao: z.array(PurchaseCompositionItemSchema, {
    error: zodTypeError({ required: "Lista de atualizações não informada.", invalidType: "Tipo não válido para a lista de atualizações." }),
  }),
  dataRequisicaoPagamento: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para data de requisição do pagamento." }) })
    .optional()
    .nullable(),
  dataLiberacaoPagamento: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para data de liberação para pagamento." }) })
    .optional()
    .nullable(),
  dataPagamento: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para data de pagamento." }) })
    .optional()
    .nullable(),
  dataPedido: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data do pedido." }) })
    .optional()
    .nullable(),
  fornecedor: z.object({
    nome: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome do fornecedor." }) })
      .optional()
      .nullable(),
    contato: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o contato do fornecedor." }) })
      .optional()
      .nullable(),
  }),
  total: z
    .number({
      error: zodTypeError({ required: "Total da compra não informado.", invalidType: "Tipo não válido para o valor total da compra." }),
    })
    .min(0, "Valor total de compra inválido."),
  transporte: z.object({
    transportadora: z.object({
      nome: z
        .string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome da transportadora." }) })
        .optional()
        .nullable(),
      contato: z
        .string({ error: zodTypeError({ invalidType: "Tipo não válido para o contato da transportadora." }) })
        .optional()
        .nullable(),
    }),
    linkRastreio: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o link de rastreio." }) })
      .optional()
      .nullable(),
    valor: z
      .number({ error: zodTypeError({ invalidType: "Tipo não válido para o valor do transporte." }) })
      .optional()
      .nullable(),
  }),
  faturamentos: z.array(
    z.object({
      titulo: z.string({ error: zodTypeError({ required: "Titulo da nota fiscal não informado." }) }),
      data: z
        .string({ error: zodTypeError({ invalidType: "Tipo não válido para data de faturamento." }) })
        .optional()
        .nullable(),
      codigoNotaFiscal: z.string({
        error: zodTypeError({ invalidType: "Tipo não válido para o código da nota fiscal." }),
      }),
    }),
  ),
  entrega: z.object({
    status: PurchaseDeliveryStatus,
    dataPrevisao: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para data de previsão de entrega." }) })
      .optional()
      .nullable(),
    dataEfetivacao: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para data de entrega." }) })
      .optional()
      .nullable(),
    localizacao: z.object({
      cep: z.string().optional().nullable(),
      uf: z.string(),
      cidade: z.string(),
      bairro: z.string().optional().nullable(),
      endereco: z.string().optional().nullable(),
      numeroOuIdentificador: z.string().optional().nullable(),
      complemento: z.string().optional().nullable(),
      latitude: z.string().optional().nullable(),
      longitude: z.string().optional().nullable(),
      // distancia: z.number().optional().nullable(),
    }),
  }),
  autor: AuthorSchema,
  metadata: z
    .object({
      pendenciasExecucao: z.string().optional().nullable(),
    })
    .optional()
    .nullable(),
  dataInsercao: z.string({
    error: zodTypeError({ invalidType: "Tipo não válido para data de inserção do controle de compra." }),
  }),
  dataEfetivacao: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para data de conclusão do controle de compra." }) })
    .optional()
    .nullable(),
});
export type TPurchaseControl = z.infer<typeof GeneralPurchaseControlSchema>;
export type TPurchaseControlDTO = TPurchaseControl & { _id: string };

export const PurchaseTagSchema = z.object({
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
export type TPurchaseControlTag = z.infer<typeof PurchaseTagSchema>;
export type TPurchaseControlTagDTO = TPurchaseControlTag & { _id: string };

export type TPurchaseControlSimplified = Pick<
  TPurchaseControl,
  | "status"
  | "registrosStatus"
  | "etiquetas"
  | "titulo"
  | "projeto"
  | "liberacao"
  | "dataPedido"
  | "fornecedor"
  | "autor"
  | "dataInsercao"
  | "dataEfetivacao"
> & {
  liberacao: {
    data: TPurchaseControl["liberacao"]["data"];
  };
  fornecedor: {
    nome: TPurchaseControl["fornecedor"]["nome"];
  };
  faturamentos: {
    codigoNotaFiscal: TPurchaseControl["faturamentos"][number]["codigoNotaFiscal"];
    data: TPurchaseControl["faturamentos"][number]["data"];
  }[];
  entrega: {
    localizacao: {
      uf: TPurchaseControl["entrega"]["localizacao"]["uf"];
      cidade: TPurchaseControl["entrega"]["localizacao"]["cidade"];
    };
    dataPrevisao: TPurchaseControl["entrega"]["dataPrevisao"];
    dataEfetivacao: TPurchaseControl["entrega"]["dataEfetivacao"];
  };
};
export type TPurchaseControlSimplifiedDTO = TPurchaseControlSimplified & { _id: string };
export const PurchaseControlSimplifiedProjection = {
  status: 1,
  registrosStatus: 1,
  etiquetas: 1,
  titulo: 1,
  projeto: 1,
  "liberacao.data": 1,
  dataPedido: 1,
  "fornecedor.nome": 1,
  "faturamentos.codigoNotaFiscal": 1,
  "faturamentos.data": 1,
  "entrega.localizacao.uf": 1,
  "entrega.localizacao.cidade": 1,
  "entrega.dataPrevisao": 1,
  "entrega.dataEfetivacao": 1,
  autor: 1,
  dataInsercao: 1,
  dataEfetivacao: 1,
};

export type TPurchaseControlKanbanSimplified = Pick<
  TPurchaseControl,
  | "status"
  | "registrosStatus"
  | "titulo"
  | "etiquetas"
  | "dataPedido"
  | "autor"
  | "dataInsercao"
  | "dataEfetivacao"
> & {
  liberacao: {
    data: TPurchaseControl["liberacao"]["data"];
  };
  fornecedor: {
    nome: TPurchaseControl["fornecedor"]["nome"];
  };
  faturamentos: {
    codigoNotaFiscal: TPurchaseControl["faturamentos"][number]["codigoNotaFiscal"];
    data: TPurchaseControl["faturamentos"][number]["data"];
  }[];
  entrega: {
    status: TPurchaseControl["entrega"]["status"];
    localizacao: {
      uf: TPurchaseControl["entrega"]["localizacao"]["uf"];
      cidade: TPurchaseControl["entrega"]["localizacao"]["cidade"];
    };
    dataPrevisao: TPurchaseControl["entrega"]["dataPrevisao"];
    dataEfetivacao: TPurchaseControl["entrega"]["dataEfetivacao"];
  };
};
export type TPurchaseControlKanbanSimplifiedDTO = TPurchaseControlKanbanSimplified & {
  _id: string;
};
export const PurchaseControlKanbanSimplifiedProjection = {
  status: 1,
  registrosStatus: 1,
  etiquetas: 1,
  titulo: 1,
  projeto: 1,
  "liberacao.data": 1,
  dataPedido: 1,
  "fornecedor.nome": 1,
  "faturamentos.codigoNotaFiscal": 1,
  "faturamentos.data": 1,
  "entrega.status": 1,
  "entrega.localizacao.uf": 1,
  "entrega.localizacao.cidade": 1,
  "entrega.dataPrevisao": 1,
  "entrega.dataEfetivacao": 1,
  autor: 1,
  dataInsercao: 1,
  dataEfetivacao: 1,
};

export type TPurchaseControlDeliveryTracking = Pick<
  TPurchaseControl,
  "titulo" | "dataPedido" | "entrega" | "fornecedor" | "transporte" | "dataInsercao" | "etiquetas"
> & {
  projetoDados?: {
    _id: string;
    nomeDoContrato: TProject["nomeDoContrato"];
    telefone: TProject["telefone"];
    vendedor: TProject["vendedor"];
  };
};
export type TPurchaseControlDeliveryTrackingDTO = TPurchaseControlDeliveryTracking & {
  _id: string;
};
export const PurchaseControlsQueryFiltersSchema = z.object({
  title: z.string({
    error: zodTypeError({ required: "Filtro de pesquisa por título não informado.", invalidType: "Tipo não válido para o filtro por pesquisa." }),
  }),
  supplier: z.string({
    error: zodTypeError({ required: "Filtro de pesquisa por fornecedor não informado.", invalidType: "Tipo não válido para o filtro por pesquisa." }),
  }),
  carrier: z.string({
    error: zodTypeError({ required: "Filtro de pesquisa por transportadora não informado.", invalidType: "Tipo não válido para o filtro por pesquisa." }),
  }),
  period: z.object(
    {
      after: z
        .string({
          error: zodTypeError({ required: "Parâmetros de período não fornecidos ou inválidos.", invalidType: "Parâmetros de período não fornecidos ou inválidos." }),
        })
        .optional()
        .nullable(),
      before: z
        .string({
          error: zodTypeError({ required: "Parâmetros de período não fornecidos ou inválidos.", invalidType: "Parâmetros de período não fornecidos ou inválidos." }),
        })
        .optional()
        .nullable(),
      type: z
        .enum([
          "dataInsercao",
          "liberacao.data",
          "dataPedido",
          "entrega.dataPrevisao",
          "entrega.dataEfetivacao",
          "dataEfetivacao",
        ])
        .optional()
        .nullable(),
    },
    {
      error: zodTypeError({ required: "Tipo da busca por período não informado.", invalidType: "Tipo não válido para o tipo da busca por período." }),
    },
  ),
  tags: z.array(
    z.string({ error: zodTypeError({ invalidType: "Tipo não válido para a referência de etiqueta da compra." }) }),
    {
      error: zodTypeError({ required: "Lista de etiquetas para filtro não informada.", invalidType: "Tipo não válido para a lista de etiquetas para filtro." }),
    },
  ),
  pendingOrder: z.boolean({
    error: zodTypeError({ required: "Flag de filtro para apenas pendências de pedido não informado.", invalidType: "Tipo não válido para a flag de filtro de apenas pendências de pedido." }),
  }),
  pendingDelivery: z.boolean({
    error: zodTypeError({ required: "Flag de filtro para apenas pendências de entrega não informado.", invalidType: "Tipo não válido para a flag de filtro de apenas pendências de entrega." }),
  }),
});

export type TPurchaseControlsQueryFilters = z.infer<typeof PurchaseControlsQueryFiltersSchema>;

export const PurchaseProjectProjection = {
  nomeDoContrato: 1,
  qtde: 1,
  cpf_cnpj: 1,
  inscricaoRural: 1,
  tipoDeServico: 1,
  telefone: 1,
  email: 1,
  cep: 1,
  uf: 1,
  cidade: 1,
  bairro: 1,
  logradouro: 1,
  numeroResidencia: 1,
  idOrdemServico: 1,
  "homologacao.status": 1,
  "homologacao.potencia": 1,
  "homologacao.fastTrack": 1,
  "pagamento.pagador": 1,
  "pagamento.contatoPagador": 1,
  "pagamento.cpf_cnpjPagador": 1,
  "pagamento.forma": 1,
  "pagamento.metodo": 1,
  "pagamento.credor": 1,
  "pagamento.credorNomeGerente": 1,
  "pagamento.credorContatoGerente": 1,
  "pagamento.negociacao": 1,
  "obra.observacoes": 1,
  produtos: 1,
  idVisitaTecnica: 1,
};

export type TPurchaseProject = Pick<
  TProject,
  | "nomeDoContrato"
  | "qtde"
  | "cpf_cnpj"
  | "inscricaoRural"
  | "tipoDeServico"
  | "telefone"
  | "email"
  | "cep"
  | "uf"
  | "cidade"
  | "bairro"
  | "logradouro"
  | "numeroResidencia"
  | "produtos"
  | "idOrdemServico"
  | "idVisitaTecnica"
> & {
  homologacao: {
    status: TProjectDTO["homologacao"]["status"];
    potencia: TProjectDTO["homologacao"]["potencia"];
    fastTrack: TProjectDTO["homologacao"]["fastTrack"];
  };
  pagamento: {
    forma: TProjectDTO["pagamento"]["forma"];
    metodo: TProjectDTO["pagamento"]["metodo"];
    pagador: TProjectDTO["pagamento"]["pagador"];
    contatoPagador: TProjectDTO["pagamento"]["contatoPagador"];
    cpf_cnpjPagador: TProjectDTO["pagamento"]["cpf_cnpjPagador"];
    credor: TProjectDTO["pagamento"]["credor"];
    credorNomeGerente: TProjectDTO["pagamento"]["credorNomeGerente"];
    credorContatoGerente: TProjectDTO["pagamento"]["credorContatoGerente"];
    negociacao: TProjectDTO["pagamento"]["negociacao"];
  };
  obra: {
    observacoes: TProjectDTO["obra"]["observacoes"];
  };
};
export type TPurchaseProjectDTO = TPurchaseProject & { _id: string };

export type TPurchaseCompositionStockEntry = Pick<
  TMaterialUpdateRegistryDTO,
  | "_id"
  | "alteracao"
  | "qtdeAnterior"
  | "qtdeNovo"
  | "precoAnterior"
  | "precoNovo"
  | "autor"
  | "dataInsercao"
>;

export type TPurchaseControlWithProjectDTO = Omit<TPurchaseControlDTO, "composicao"> & {
  projetoDados: TPurchaseProjectDTO | null;
  composicao: Array<
    TPurchaseControlDTO["composicao"][number] & {
      entradasEstoque?: TPurchaseCompositionStockEntry[];
    }
  >;
};
