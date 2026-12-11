import { z } from "zod";
import { AuthorSchema } from "./users";
import { zodTypeError } from "@/lib/zod-errors";

export const PosVendaCallSchema = z.object({
	titulo: z.string({
		error: zodTypeError({ required: "Título é obrigatório", invalidType: "Título deve ser uma string" }),
	}),
	status: z.enum(["PENDENTE", "AGUARDANDO PAGAMENTO", "PAGO", "CONCLUÍDO"], {
		error: zodTypeError({ required: "Status é obrigatório", invalidType: "Status deve ser uma string" }),
	}),
	descricao: z.string({
		error: zodTypeError({ required: "Descrição é obrigatória", invalidType: "Descrição deve ser uma string" }),
	}),
	projeto: z
		.object({
			id: z.string({
				error: zodTypeError({ required: "ID do projeto é obrigatório", invalidType: "ID do projeto deve ser uma string" }),
			}),
			identificador: z.string({
				error: zodTypeError({ required: "Identificador do projeto é obrigatório", invalidType: "Identificador do projeto deve ser uma string" }),
			}),
			nome: z.string({
				error: zodTypeError({ required: "Nome do projeto é obrigatório", invalidType: "Nome do projeto deve ser uma string" }),
			}),
			tipo: z.string({
				error: zodTypeError({ required: "Tipo do projeto é obrigatório", invalidType: "Tipo do projeto deve ser uma string" }),
			}),
		})
		.optional()
		.nullable(),
	metadados: z.object({
		cobravel: z
			.boolean({
				error: zodTypeError({ required: "Cobravel é obrigatório", invalidType: "Cobravel deve ser uma boolean" }),
			})
			.optional()
			.nullable(),
		valor: z
			.number({
				error: zodTypeError({ required: "Valor é obrigatório", invalidType: "Valor deve ser um número" }),
			})
			.optional()
			.nullable(),
		dataPagamento: z
			.string({
				error: zodTypeError({ required: "Data de pagamento é obrigatória", invalidType: "Data de pagamento deve ser uma string" }),
			})
			.datetime({
				message: "Data de pagamento deve ser uma data válida",
			})
			.optional()
			.nullable(),
	}),
	atualizacoes: z.array(
		z.object({
			descricao: z.string({
				error: zodTypeError({ required: "Descrição da atualização é obrigatória", invalidType: "Descrição da atualização deve ser uma string" }),
			}),
			data: z.string({
				error: zodTypeError({ required: "Data da atualização é obrigatória", invalidType: "Data da atualização deve ser uma string" }),
			}),
			autor: AuthorSchema,
		}),
		{
			error: zodTypeError({ required: "Atualizações são obrigatórias", invalidType: "Atualizações devem ser um array" }),
		},
	),
	dataInsercao: z
		.string({
			error: zodTypeError({ required: "Data de inserção é obrigatória", invalidType: "Data de inserção deve ser uma string" }),
		})
		.datetime({
			message: "Data de inserção deve ser uma data válida",
		}),
	dataUltimaAtualizacao: z
		.string({
			error: zodTypeError({ required: "Data da última atualização é obrigatória", invalidType: "Data da última atualização deve ser uma string" }),
		})
		.datetime({
			message: "Data de inserção deve ser uma data válida",
		}),
	dataEfetivacao: z
		.string({
			error: zodTypeError({ required: "Data de efetivação é obrigatória", invalidType: "Data de efetivação deve ser uma string" }),
		})
		.datetime({
			message: "Data de efetivação deve ser uma data válida",
		})
		.optional()
		.nullable(),
	autor: AuthorSchema.optional().nullable(),
});
export type TPosVendaCall = z.infer<typeof PosVendaCallSchema>;
export type TPosVendaCallDTO = TPosVendaCall & { _id: string };
