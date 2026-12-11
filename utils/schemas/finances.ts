import { z } from "zod";
import { AuthorSchema } from "./users";
import { zodTypeError } from "@/lib/zod-errors";

const AccountsChartNatureEnumSchema = z.enum([
  "ATIVO",
  "PASSIVO",
  "PATRIMONIO_LIQUIDO",
  "RECEITA",
  "CUSTO",
  "DESPESA",
]);
export type TAccountsChartNatureEnum = z.infer<typeof AccountsChartNatureEnumSchema>;
export const AccountsChartSchema = z.object({
  nome: z.string({
    error: zodTypeError({ required: "Nome não informado.", invalidType: "Tipo inválido para o nome." }),
  }),
  codigo: z.string({
    error: zodTypeError({ required: "Código não informado.", invalidType: "Tipo inválido para o código." }),
  }),
  natureza: AccountsChartNatureEnumSchema,
  contaPai: z.object({
    id: z.string({
      error: zodTypeError({ required: "ID da conta pai não informado.", invalidType: "Tipo inválido para o ID da conta pai." }),
    }),
    nome: z.string({
      error: zodTypeError({ required: "Nome da conta pai não informado.", invalidType: "Tipo inválido para o nome da conta pai." }),
    }),
    natureza: AccountsChartNatureEnumSchema,
  }),
  dataInsercao: z
    .string({
      error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo inválido para a data de inserção." }),
    })
    .datetime({ message: "Tipo inválido para a data de inserção." }),
});
export type TAccountsChart = z.infer<typeof AccountsChartSchema>;

export const AccountingEntriesSchema = z.object({
  titulo: z.string({
    error: zodTypeError({ required: "Título não informado.", invalidType: "Tipo inválido para o título." }),
  }),
  anotacoes: z.string({
    error: zodTypeError({ invalidType: "Tipo inválido para as anotações." }),
  }),
  contaDebito: z.object({
    id: z.string({
      error: zodTypeError({ required: "ID da conta débito não informado.", invalidType: "Tipo inválido para o ID da conta débito." }),
    }),
    nome: z.string({
      error: zodTypeError({ required: "Nome da conta débito não informado.", invalidType: "Tipo inválido para o nome da conta débito." }),
    }),
  }),
  contaCredito: z.object({
    id: z.string({
      error: zodTypeError({ required: "ID da conta crédito não informado.", invalidType: "Tipo inválido para o ID da conta crédito." }),
    }),
    nome: z.string({
      error: zodTypeError({ required: "Nome da conta crédito não informado.", invalidType: "Tipo inválido para o nome da conta crédito." }),
    }),
  }),
  projeto: z
    .object({
      identificador: z.string({
        error: zodTypeError({ required: "Identificador do projeto não informado.", invalidType: "Tipo inválido para o identificador do projeto." }),
      }),
      id: z.string({
        error: zodTypeError({ required: "ID do projeto não informado.", invalidType: "Tipo inválido para o ID do projeto." }),
      }),
      nome: z.string({
        error: zodTypeError({ required: "Nome do projeto não informado.", invalidType: "Tipo inválido para o nome do projeto." }),
      }),
    })
    .optional()
    .nullable(),
  valor: z.number({
    error: zodTypeError({ required: "Valor não informado.", invalidType: "Tipo inválido para o valor." }),
  }),
  valorPrevisto: z.number({
    error: zodTypeError({ required: "Valor previsto não informado.", invalidType: "Tipo inválido para o valor previsto." }),
  }),
  dataCompetencia: z
    .string({
      error: zodTypeError({ required: "Data de competência não informada.", invalidType: "Tipo inválido para a data de competência." }),
    })
    .datetime({ message: "Tipo inválido para a data de competência." }),
  autor: AuthorSchema,
  dataInsercao: z
    .string({
      error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo inválido para a data de inserção." }),
    })
    .datetime({ message: "Tipo inválido para a data de inserção." }),
});

export type TAccountingEntry = z.infer<typeof AccountingEntriesSchema>;

const FinancialAccountsTypeEnumSchema = z.enum(["CAIXA", "CARTEIRA_DIGITAL", "BANCO"]);
export type TFinancialAccountsTypeEnum = z.infer<typeof FinancialAccountsTypeEnumSchema>;
export const FinancialAccountsSchema = z.object({
  ativo: z.boolean({
    error: zodTypeError({ required: "Ativo não informado.", invalidType: "Tipo inválido para o ativo." }),
  }),
  nome: z.string({
    error: zodTypeError({ required: "Nome não informado.", invalidType: "Tipo inválido para o nome." }),
  }),
  descricao: z.string({
    error: zodTypeError({ required: "Descrição não informada.", invalidType: "Tipo inválido para a descrição." }),
  }),
  tipo: FinancialAccountsTypeEnumSchema,
  contaContabil: z.object({
    id: z.string({
      error: zodTypeError({ required: "ID da conta contábil não informado.", invalidType: "Tipo inválido para o ID da conta contábil." }),
    }),
    nome: z.string({
      error: zodTypeError({ required: "Nome da conta contábil não informado.", invalidType: "Tipo inválido para o nome da conta contábil." }),
    }),
  }),
  saldoInicial: z.object({
    valor: z.number({
      error: zodTypeError({ required: "Saldo inicial não informado.", invalidType: "Tipo inválido para o saldo inicial." }),
    }),
    data: z
      .string({
        error: zodTypeError({ required: "Data não informada.", invalidType: "Tipo inválido para a data." }),
      })
      .datetime({ message: "Tipo inválido para a data." }),
  }),
  // Bank specific details
  metadados: z
    .object({
      tipo: z.literal(FinancialAccountsTypeEnumSchema.enum.BANCO),
      nome: z.string({
        error: zodTypeError({ required: "Nome não informado.", invalidType: "Tipo inválido para o nome." }),
      }),
      codigo: z.string({
        error: zodTypeError({ required: "Código não informado.", invalidType: "Tipo inválido para o código." }),
      }),
      agencia: z.string({
        error: zodTypeError({ required: "Agência não informada.", invalidType: "Tipo inválido para a agência." }),
      }),
      numero: z.string({
        error: zodTypeError({ required: "Número da conta não informado.", invalidType: "Tipo inválido para o número da conta." }),
      }),
      digito: z.string({
        error: zodTypeError({ required: "Digito da conta não informado.", invalidType: "Tipo inválido para o digito da conta." }),
      }),
      tipoConta: z.enum(["CORRENTE", "POUPANÇA"]),
    })
    .optional()
    .nullable(),
  dataInsercao: z
    .string({
      error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo inválido para a data de inserção." }),
    })
    .datetime({ message: "Tipo inválido para a data de inserção." }),
});

export type TFinancialAccounts = z.infer<typeof FinancialAccountsSchema>;

export const FinancialTransactionTypeEnumSchema = z.enum(["ENTRADA", "SAÍDA"]);
export type TFinancialTransactionTypeEnum = z.infer<typeof FinancialTransactionTypeEnumSchema>;
export const FinancialTransactionMethodEnumSchema = z.enum([
  "DINHEIRO",
  "CARTÃO DE DÉBITO",
  "CARTÃO DE CRÉDITO",
  "PIX",
  "TRANSFERÊNCIA",
  "BOLETO",
  "CHEQUE",
  "OUTRO",
  "A DEFINIR",
]);
export type TFinancialTransactionMethodEnum = z.infer<typeof FinancialTransactionMethodEnumSchema>;

export const FinancialTransactionSchema = z.object({
  lancamentoContabil: z.object({
    id: z.string({
      error: zodTypeError({ required: "ID do lançamento contábil não informado.", invalidType: "Tipo inválido para o ID do lançamento contábil." }),
    }),
    nome: z.string({
      error: zodTypeError({ required: "Nome do lançamento contábil não informado.", invalidType: "Tipo inválido para o nome do lançamento contábil." }),
    }),
  }),
  contaFinanceira: z.object({
    id: z.string({
      error: zodTypeError({ required: "ID da conta financeira não informado.", invalidType: "Tipo inválido para o ID da conta financeira." }),
    }),
    nome: z.string({
      error: zodTypeError({ required: "Nome da conta financeira não informado.", invalidType: "Tipo inválido para o nome da conta financeira." }),
    }),
    tipo: FinancialAccountsTypeEnumSchema,
  }),
  titulo: z.string({
    error: zodTypeError({ required: "Título não informado.", invalidType: "Tipo inválido para o título." }),
  }),
  tipo: FinancialTransactionTypeEnumSchema,
  valor: z.number({
    error: zodTypeError({ required: "Valor não informado.", invalidType: "Tipo inválido para o valor." }),
  }),
  metodo: FinancialTransactionMethodEnumSchema,
  dataPrevisao: z
    .string({
      error: zodTypeError({ required: "Data de previsão não informada.", invalidType: "Tipo inválido para a data de previsão." }),
    })
    .datetime({ message: "Tipo inválido para a data de previsão." }),
  dataEfetivacao: z
    .string({
      error: zodTypeError({ invalidType: "Tipo inválido para a data de efetivação." }),
    })
    .datetime({ message: "Tipo inválido para a data de efetivação." })
    .optional()
    .nullable(),
  parcela: z
    .number({
      error: zodTypeError({ invalidType: "Tipo inválido para o número da parcela." }),
    })
    .int()
    .optional()
    .nullable(),
  totalParcelas: z
    .number({
      error: zodTypeError({ invalidType: "Tipo inválido para o total de parcelas." }),
    })
    .int()
    .optional()
    .nullable(),
  provedorReferencia: z
    .string({
      error: zodTypeError({ invalidType: "Tipo inválido para a referência do provedor." }),
    })
    .optional()
    .nullable(),
  provedorStatus: z
    .string({
      error: zodTypeError({ invalidType: "Tipo inválido para o status do provedor." }),
    })
    .optional()
    .nullable(),
  conciliado: z
    .boolean({
      error: zodTypeError({ invalidType: "Tipo inválido para o status de conciliação." }),
    })
    .optional()
    .nullable(),
  conciliacaoId: z
    .string({
      error: zodTypeError({ invalidType: "Tipo inválido para o ID da conciliação." }),
    })
    .optional()
    .nullable(),
  dataReconciliacao: z
    .string({
      error: zodTypeError({ invalidType: "Tipo inválido para a data de reconciliação." }),
    })
    .datetime({ message: "Tipo inválido para a data de reconciliação." })
    .optional()
    .nullable(),
  referenciaExterno: z
    .string({
      error: zodTypeError({ invalidType: "Tipo inválido para a referência externa." }),
    })
    .optional()
    .nullable(),
  autor: AuthorSchema,
  dataInsercao: z
    .string({
      error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo inválido para a data de inserção." }),
    })
    .datetime({ message: "Tipo inválido para a data de inserção." }),
});
export type TFinancialTransaction = z.infer<typeof FinancialTransactionSchema>;

/**
 * FINANCIAL RECONCILIATION
 *
 * Stores a "reconciliation session": user uploads a PDF bank statement, AI extracts
 * lines, the system matches them against transactions in the selected account/period,
 * and the user confirms. Each matched transaction is stamped with `conciliado`,
 * `conciliacaoId`, `dataReconciliacao` and `referenciaExterno`.
 */
export const FinancialReconciliationStatusEnumSchema = z.enum(["RASCUNHO", "CONCLUIDA"]);
export type TFinancialReconciliationStatus = z.infer<
  typeof FinancialReconciliationStatusEnumSchema
>;

export const FinancialReconciliationMatchStrategyEnumSchema = z.enum([
  "EXATA",
  "APROXIMADA",
  "IA",
  "MANUAL",
  "CRIADA",
]);
export type TFinancialReconciliationMatchStrategy = z.infer<
  typeof FinancialReconciliationMatchStrategyEnumSchema
>;

export const FinancialReconciliationExtractedLineSchema = z.object({
  id: z.string({
    error: zodTypeError({ required: "ID da linha extraída não informado.", invalidType: "Tipo inválido para o ID da linha extraída." }),
  }),
  data: z
    .string({
      error: zodTypeError({ required: "Data da linha extraída não informada.", invalidType: "Tipo inválido para a data da linha extraída." }),
    })
    .datetime({ message: "Tipo inválido para a data da linha extraída." }),
  descricao: z.string({
    error: zodTypeError({ required: "Descrição da linha extraída não informada.", invalidType: "Tipo inválido para a descrição da linha extraída." }),
  }),
  valor: z.number({
    error: zodTypeError({ required: "Valor da linha extraída não informado.", invalidType: "Tipo inválido para o valor da linha extraída." }),
  }),
  tipo: FinancialTransactionTypeEnumSchema,
  documento: z
    .string({
      error: zodTypeError({ invalidType: "Tipo inválido para o documento da linha extraída." }),
    })
    .optional()
    .nullable(),
});
export type TFinancialReconciliationExtractedLine = z.infer<
  typeof FinancialReconciliationExtractedLineSchema
>;

export const FinancialReconciliationMatchSchema = z.object({
  linhaId: z.string({
    error: zodTypeError({ required: "ID da linha não informado.", invalidType: "Tipo inválido para o ID da linha." }),
  }),
  transacaoId: z
    .string({
      error: zodTypeError({ invalidType: "Tipo inválido para o ID da transação." }),
    })
    .nullable(),
  transacaoCriadaId: z
    .string({
      error: zodTypeError({ invalidType: "Tipo inválido para o ID da transação criada." }),
    })
    .nullable()
    .optional(),
  score: z
    .number({
      error: zodTypeError({ required: "Score não informado.", invalidType: "Tipo inválido para o score." }),
    })
    .min(0)
    .max(1),
  estrategia: FinancialReconciliationMatchStrategyEnumSchema,
});
export type TFinancialReconciliationMatch = z.infer<typeof FinancialReconciliationMatchSchema>;

export const FinancialReconciliationSchema = z.object({
  contaFinanceira: z.object({
    id: z.string({
      error: zodTypeError({ required: "ID da conta financeira não informado.", invalidType: "Tipo inválido para o ID da conta financeira." }),
    }),
    nome: z.string({
      error: zodTypeError({ required: "Nome da conta financeira não informado.", invalidType: "Tipo inválido para o nome da conta financeira." }),
    }),
    tipo: FinancialAccountsTypeEnumSchema,
  }),
  periodo: z.object({
    inicio: z
      .string({
        error: zodTypeError({ required: "Data de início do período não informada.", invalidType: "Tipo inválido para a data de início do período." }),
      })
      .datetime({ message: "Tipo inválido para a data de início do período." }),
    fim: z
      .string({
        error: zodTypeError({ required: "Data de fim do período não informada.", invalidType: "Tipo inválido para a data de fim do período." }),
      })
      .datetime({ message: "Tipo inválido para a data de fim do período." }),
  }),
  pdf: z.object({
    url: z
      .string({
        error: zodTypeError({ required: "URL do PDF não informada.", invalidType: "Tipo inválido para a URL do PDF." }),
      })
      .url({ message: "URL do PDF inválida." }),
    nomeOriginal: z.string({
      error: zodTypeError({ required: "Nome original do PDF não informado.", invalidType: "Tipo inválido para o nome original do PDF." }),
    }),
  }),
  status: FinancialReconciliationStatusEnumSchema,
  linhasExtraidas: z.array(FinancialReconciliationExtractedLineSchema),
  matches: z.array(FinancialReconciliationMatchSchema),
  autor: AuthorSchema,
  dataInsercao: z
    .string({
      error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo inválido para a data de inserção." }),
    })
    .datetime({ message: "Tipo inválido para a data de inserção." }),
});
export type TFinancialReconciliation = z.infer<typeof FinancialReconciliationSchema>;
