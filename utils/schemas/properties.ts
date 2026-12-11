import { z } from "zod";
import { AuthorSchema } from "./users";
import { zodTypeError } from "@/lib/zod-errors";

export const PropertyMetadataVehicleSchema = z.object({
	tipo: z.literal("VEÍCULO"),
	kmInicial: z.number({
		error: zodTypeError({ required: "Kilometragem inicial não informada.", invalidType: "Tipo não válido para a kilometragem inicial." }),
	}),
	kmAcumulado: z.number({
		error: zodTypeError({ required: "Kilometragem acumulada não informada.", invalidType: "Tipo não válido para a kilometragem acumulada." }),
	}),
	kmIntervaloRevisao: z.number({
		error: zodTypeError({ required: "Kilometragem do intervalo de revisão não informada.", invalidType: "Tipo não válido para a kilometragem do intervalo de revisão." }),
	}),
	kmProximaRevisao: z.number({
		error: zodTypeError({ required: "Kilometragem da próxima manutenção não informada.", invalidType: "Tipo não válido para a kilometragem da próxima manutenção." }),
	}),
	revisoes: z.array(
		z.object({
			km: z.number({
				error: zodTypeError({ required: "Kilometragem da revisão não informada.", invalidType: "Tipo não válido para a kilometragem da revisão." }),
			}),
			data: z.string().datetime({ message: "Tipo inválido para a data da revisão." }),
		}),
	),
});
export type TPropertyMetadataVehicle = z.infer<typeof PropertyMetadataVehicleSchema>;
const GeneralPropertySchema = z.object({
	ativo: z.boolean({
		error: zodTypeError({ required: "Status da propriedade não informado.", invalidType: "Tipo não válido para o status da propriedade." }),
	}),
	nome: z.string(),
	identificador: z.string(),
	imagemUrl: z.string().optional().nullable(),
	anotacoes: z.string().optional().nullable(),
	metadados: z.discriminatedUnion("tipo", [PropertyMetadataVehicleSchema]),
	usoTemporarioLinkUrlQRCode: z.string().optional().nullable(),
	justificativaUsoTemporarioObrigatorio: z
		.boolean({
			error: zodTypeError({ invalidType: "Tipo não válido para a justificativa de uso temporário." }),
		})
		.optional()
		.nullable(),
	autor: AuthorSchema,
	dataInsercao: z.string().datetime(),
});
export const InsertPropertySchema = z.object({
	ativo: z.boolean({
		error: zodTypeError({ required: "Status da propriedade não informado.", invalidType: "Tipo não válido para o status da propriedade." }),
	}),
	nome: z.string({ error: zodTypeError({ required: "Nome da propriedade não informado.", invalidType: "Tipo não válido para o nome da propriedade." }) }),
	identificador: z.string({
		error: zodTypeError({ required: "Identificador da propriedade não informado.", invalidType: "Tipo não válido para o identificador da propriedade." }),
	}),
	imagemUrl: z.string().optional().nullable(),
	anotacoes: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para as anotações da propriedade." }),
		})
		.optional()
		.nullable(),
	metadados: z.discriminatedUnion("tipo", [PropertyMetadataVehicleSchema]),
	usoTemporarioLinkUrlQRCode: z
		.string({
			error: zodTypeError({ required: "URL do QR Code não informada.", invalidType: "Tipo não válido para a URL do QR Code." }),
		})
		.optional()
		.nullable(),
	justificativaUsoTemporarioObrigatorio: z
		.boolean({
			error: zodTypeError({ invalidType: "Tipo não válido para a justificativa de uso temporário." }),
		})
		.optional()
		.nullable(),
	autor: AuthorSchema,
	dataInsercao: z
		.string({ error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo não válido para a data de inserção da propriedade." }) })
		.datetime({ message: "Tipo inválido para a data de inserção." }),
});
export type TProperty = z.infer<typeof GeneralPropertySchema>;

export type TPropertyDTO = TProperty & { _id: string };

export const PropertyUsageVehicleUsageMetadataSchema = z.object({
	tipo: z.literal("USO DE VEÍCULO"),
	kmInicial: z.number({
		error: zodTypeError({ required: "Kilometragem inicial não informada.", invalidType: "Tipo não válido para a kilometragem inicial." }),
	}),
	kmFinal: z
		.number({
			error: zodTypeError({ required: "Kilometragem final não informada." }),
		})
		.optional()
		.nullable(),
});
export type TPropertyUsageVehicleUsageMetadata = z.infer<typeof PropertyUsageVehicleUsageMetadataSchema>;

export const PropertyTemporaryUsageSchema = z.object({
	propriedade: z.object({
		id: z.string({
			error: zodTypeError({ required: "ID da propriedade não informado.", invalidType: "Tipo não válido para o ID da propriedade." }),
		}),
		nome: z.string({
			error: zodTypeError({ required: "Nome da propriedade não informado.", invalidType: "Tipo não válido para o nome da propriedade." }),
		}),
		identificador: z.string({
			error: zodTypeError({ required: "Identificador da propriedade não informado.", invalidType: "Tipo não válido para o identificador da propriedade." }),
		}),
		imagemUrl: z
			.string({
				error: zodTypeError({ required: "URL da imagem da propriedade não informada.", invalidType: "Tipo não válido para a URL da imagem da propriedade." }),
			})
			.optional()
			.nullable(),
	}),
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
	arquivos: z.array(
		z.object({
			titulo: z.string({
				error: zodTypeError({ required: "Título do arquivo não informado.", invalidType: "Tipo não válido para o título do arquivo." }),
			}),
			url: z.string({
				error: zodTypeError({ required: "URL do arquivo não informada.", invalidType: "Tipo não válido para a URL do arquivo." }),
			}),
			tamanho: z.number({
				error: zodTypeError({ required: "Tamanho do arquivo não informado.", invalidType: "Tipo não válido para o tamanho do arquivo." }),
			}),
			formato: z.string({
				error: zodTypeError({ required: "Formato do arquivo não informado.", invalidType: "Tipo não válido para o formato do arquivo." }),
			}),
		}),
	),
	justificativa: z
		.string({
			error: zodTypeError({ required: "Justificativa não informada.", invalidType: "Tipo não válido para a justificativa." }),
		})
		.optional()
		.nullable(),
	anotacoes: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para as anotações." }),
		})
		.optional()
		.nullable(),
	metadados: z.discriminatedUnion("tipo", [PropertyUsageVehicleUsageMetadataSchema]),
	dataInicio: z.string().datetime({ message: "Tipo inválido para a data de início." }).optional().nullable(),
	dataFim: z.string().datetime({ message: "Tipo inválido para a data de fim." }).optional().nullable(),
	autor: AuthorSchema.extend({
		cpf: z.string({
			error: zodTypeError({ required: "CPF do autor não informado.", invalidType: "Tipo não válido para o CPF do autor." }),
		}),
		telefone: z.string({
			error: zodTypeError({ required: "Telefone do autor não informado.", invalidType: "Tipo não válido para o telefone do autor." }),
		}),
	}),
	dataInsercao: z.string().datetime({ message: "Tipo inválido para a data de inserção." }),
});
export type TPropertyTemporaryUsage = z.infer<typeof PropertyTemporaryUsageSchema>;
export type TPropertyTemporaryUsageDTO = TPropertyTemporaryUsage & { _id: string };
