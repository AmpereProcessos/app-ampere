import { z } from "zod";
import { AuthorSchema } from "./users";
import { zodTypeError } from "@/lib/zod-errors";

export const TransportControlTransportItemSchema = z.object({
	ordem: z
		.number({
			error: zodTypeError({ required: "Ordem é obrigatória", invalidType: "Ordem deve ser um número" }),
		})
		.describe("Ordem do transporte na rota."),
	id: z
		.string({
			error: zodTypeError({ required: "ID é obrigatório", invalidType: "ID deve ser uma string" }),
		})
		.describe("ID do transporte (controle de compra)."),
	titulo: z
		.string({
			error: zodTypeError({ required: "Título é obrigatório", invalidType: "Título deve ser uma string" }),
		})
		.describe("Título do transporte (controle de compra)."),
	projeto: z.object(
		{
			id: z
				.string({
					error: zodTypeError({ required: "ID do projeto é obrigatório", invalidType: "ID do projeto deve ser uma string" }),
				})
				.optional()
				.nullable(),
			nome: z
				.string({
					error: zodTypeError({ required: "Nome do projeto é obrigatório", invalidType: "Nome do projeto deve ser uma string" }),
				})
				.optional()
				.nullable(),
		},
		{
			error: zodTypeError({ required: "Projeto é obrigatório", invalidType: "Projeto deve ser um objeto" }),
		},
	),
	anexos: z.array(
		z.object(
			{
				idArquivoReferencia: z.string({
					error: zodTypeError({ required: "ID do arquivo de referência é obrigatório" }),
				}),

				titulo: z
					.string({
						error: zodTypeError({ required: "Título é obrigatório", invalidType: "Título deve ser uma string" }),
					})
					.describe("Título do anexo."),
				identificador: z
					.string({
						error: zodTypeError({ invalidType: "Identificador deve ser uma string" }),
					})
					.optional()
					.nullable()
					.describe("Identificador de configuração do anexo."),
				url: z
					.string({
						error: zodTypeError({ required: "URL é obrigatória", invalidType: "URL deve ser uma string" }),
					})
					.describe("URL do anexo."),
				formato: z.string({
					error: zodTypeError({ required: "Formato é obrigatório", invalidType: "Formato deve ser uma string" }),
				}),
				tamanho: z.number({
					error: zodTypeError({ required: "Tamanho é obrigatório", invalidType: "Tamanho deve ser um número" }),
				}),
			},
			{
				error: zodTypeError({ required: "Anexos é obrigatório", invalidType: "Anexos deve ser um array" }),
			},
		),
		{
			error: zodTypeError({ required: "Anexos é obrigatório", invalidType: "Anexos deve ser um array" }),
		},
	),
	dataEfetivacao: z
		.string({
			error: zodTypeError({ invalidType: "Data de efetivação deve ser uma string" }),
		})
		.optional()
		.nullable()
		.describe("Data de efetivação/entrega do transporte."),
});
export const TransportControlCostItemSchema = z.object({
	identificador: z
		.string({
			error: zodTypeError({ invalidType: "Identificador deve ser uma string" }),
		})
		.optional()
		.nullable()
		.describe("Identificador de configuração do custo."),
	descricao: z
		.string({
			error: zodTypeError({ required: "Descrição é obrigatória", invalidType: "Descrição deve ser uma string" }),
		})
		.describe("Descrição do custo."),
	valor: z
		.number({
			error: zodTypeError({ required: "Valor é obrigatório", invalidType: "Valor deve ser um número" }),
		})
		.describe("Valor do custo."),
	anexos: z.array(
		z.object(
			{
				idArquivoReferencia: z.string({
					error: zodTypeError({ required: "ID do arquivo de referência é obrigatório" }),
				}),
				titulo: z.string({
					error: zodTypeError({ required: "Título é obrigatório", invalidType: "Título deve ser uma string" }),
				}),
				url: z.string({
					error: zodTypeError({ required: "URL é obrigatória", invalidType: "URL deve ser uma string" }),
				}),
				formato: z.string({
					error: zodTypeError({ required: "Formato é obrigatório", invalidType: "Formato deve ser uma string" }),
				}),
				tamanho: z.number({
					error: zodTypeError({ required: "Tamanho é obrigatório", invalidType: "Tamanho deve ser um número" }),
				}),
			},
			{
				error: zodTypeError({ required: "Anexos é obrigatório", invalidType: "Anexos deve ser um array" }),
			},
		),
	),
});
export const TransportControlSchema = z.object({
	identificador: z
		.number({
			error: zodTypeError({ required: "Identificador é obrigatório", invalidType: "Identificador deve ser um número" }),
		})
		.describe("Identificador númerico único para o controle de transporte"),
	titulo: z
		.string({
			error: zodTypeError({ required: "Título é obrigatório", invalidType: "Título deve ser uma string" }),
		})
		.describe("Título do controle de transporte."),
	responsaveis: z.array(
		z.object({
			id: z.string({
				error: zodTypeError({ required: "ID do responsável não informado.", invalidType: "Tipo não válido para o ID do responsável." }),
			}),
			nome: z.string({
				error: zodTypeError({ required: "Nome do responsável não informado.", invalidType: "Tipo não válido para o nome do responsável." }),
			}),
			avatar_url: z
				.string({
					error: zodTypeError({ required: "Avatar do responsável não informado.", invalidType: "Tipo não válido para o avatar do responsável." }),
				})
				.optional()
				.nullable(),
			telefone: z.string({
				error: zodTypeError({ required: "Telefone do responsável não informado.", invalidType: "Tipo não válido para o telefone do responsável." }),
			}),
		}),
	),
	itens: z.array(TransportControlTransportItemSchema, {
		error: zodTypeError({ required: "Itens é obrigatório", invalidType: "Itens deve ser um array" }),
	}),
	configuracoes: z.object({
		custoQuilometragem: z.number({
			error: zodTypeError({ required: "Custo quilométrico é obrigatório", invalidType: "Custo quilométrico deve ser um número" }),
		}),
	}),
	distanciaQuilometragemInicial: z
		.number({
			error: zodTypeError({ invalidType: "Distância quilométrica inicial deve ser um número" }),
		})
		.optional()
		.nullable()
		.describe("Distância quilométrica inicial do transporte geral."),
	distanciaQuilometragemInicialImagemUrl: z
		.string({
			error: zodTypeError({ invalidType: "URL da imagem da distância quilométrica inicial deve ser uma string" }),
		})
		.optional()
		.nullable()
		.describe("URL da imagem da distância quilométrica inicial do transporte geral."),
	distanciaQuilometragemFinal: z
		.number({
			error: zodTypeError({ invalidType: "Distância quilométrica final deve ser um número" }),
		})
		.optional()
		.nullable()
		.describe("Distância quilométrica final do transporte geral."),
	distanciaQuilometragemFinalImagemUrl: z
		.string({
			error: zodTypeError({ invalidType: "URL da imagem da distância quilométrica final deve ser uma string" }),
		})
		.optional()
		.nullable()
		.describe("URL da imagem da distância quilométrica final do transporte geral."),
	dataInicio: z
		.string({
			error: zodTypeError({ required: "Data de início é obrigatória", invalidType: "Data de início deve ser uma string" }),
		})
		.optional()
		.nullable()
		.describe("Data de início do transporte geral."),
	dataFim: z
		.string({
			error: zodTypeError({ invalidType: "Data de fim deve ser uma string" }),
		})
		.optional()
		.nullable()
		.describe("Data de fim do transporte geral."),
	custos: z.array(TransportControlCostItemSchema, {
		error: zodTypeError({ required: "Custos é obrigatório", invalidType: "Custos deve ser um array" }),
	}),
	autor: AuthorSchema,
	dataValidacao: z
		.string({
			error: zodTypeError({ invalidType: "Data de validação deve ser uma string" }),
		})
		.optional()
		.nullable()
		.describe("Data de validação do transporte geral."),
	dataInsercao: z
		.string({
			error: zodTypeError({ required: "Data de inserção é obrigatória", invalidType: "Data de inserção deve ser uma string" }),
		})
		.datetime({ message: "Data de inserção deve ser uma data válida" }),
});
export type TTransportControl = z.infer<typeof TransportControlSchema>;
