import { ObjectId } from "mongodb";
import z from "zod";
import { zodTypeError } from "@/lib/zod-errors";

const ResponsibleSchema = z.object({
	id: z.string({
		error: zodTypeError({ required: "ID do responsável da ativade não informado.", invalidType: "Tipo não válido para id do responsável da ativade." }),
	}),
	nome: z.string({
		error: zodTypeError({ required: "Nome do responsável da ativade não informado.", invalidType: "Tipo não válido para nome do responsável da ativade." }),
	}),
	avatar_url: z.string().optional().nullable(),
});
const GeneralActivitySchema = z.object({
	titulo: z.string(), // resume of the activity
	descricao: z.string(), // description of what to be done
	responsaveis: z.array(ResponsibleSchema),
	projeto: z.object({
		id: z.string().optional().nullable(),
		nome: z.string().optional().nullable(),
		identificador: z.string().optional().nullable(),
	}),
	subatividades: z.array(
		z.object({
			titulo: z.string(),
			descricao: z.string(),
			dataVencimento: z.string().datetime().optional().nullable(),
			dataConclusao: z.string().datetime().optional().nullable(),
			responsavel: ResponsibleSchema.optional().nullable(),
			dataInsercao: z.string(),
		}),
	),
	dataVencimento: z.string().datetime().optional().nullable(),
	dataConclusao: z.string().datetime().optional().nullable(),
	dataInsercao: z.string().datetime(),
	autor: z.object({
		id: z.string(),
		nome: z.string(),
		avatar_url: z.string().optional().nullable(),
	}),
});

export const InsertActivitySchema = z.object({
	titulo: z.string({ error: zodTypeError({ required: "Título da atividade não informado.", invalidType: "Tipo não válido para o título da atividade." }) }), // resume of the activity
	descricao: z.string({
		error: zodTypeError({ required: "Descrição da atividade não informada.", invalidType: "Tipo não válido para a descrição da atividade." }),
	}), // description of what to be done
	responsaveis: z.array(ResponsibleSchema),
	projeto: z.object({
		id: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para a referência de projeto." }) }).optional().nullable(),
		nome: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome do projeto referência." }) }).optional().nullable(),
		identificador: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o identificador do projeto referência." }) }).optional().nullable(),
	}),
	subatividades: z.array(
		z.object({
			titulo: z.string({
				error: zodTypeError({ required: "Título da subatividade não informado.", invalidType: "Tipo não válido para o título da subatividade." }),
			}),
			descricao: z.string({
				error: zodTypeError({ required: "Descrição da subatividade não informada.", invalidType: "Tipo não válido para a descrição da subatividade." }),
			}),
			dataVencimento: z
				.string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de vencimento da subatividade." }) })
				.datetime({ message: "Formato inválido para a data de vencimento da subatividade." })
				.optional()
				.nullable(),
			dataConclusao: z
				.string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de conclusão da subatividade." }) })
				.datetime({ message: "Formato inválido para a data de conclusão da subatividade." })
				.optional()
				.nullable(),
			responsavel: ResponsibleSchema.optional().nullable(),
			dataInsercao: z
				.string({
					error: zodTypeError({ required: "Data de inserção da subatividade não informada.", invalidType: "Tipo não válido para a data de inserção da subatividade." }),
				})
				.datetime({ message: "Formato inválido para a data de inserção da subatividade." }),
		}),
	),
	dataVencimento: z
		.string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de vencimento da atividade." }) })
		.datetime({ message: "Formato inválido para a data de vencimento da atividade." })
		.optional()
		.nullable(),
	dataConclusao: z
		.string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de conclusão da atividade." }) })
		.datetime({ message: "Formato inválido para a data de conclusão da atividade." })
		.optional()
		.nullable(),
	dataInsercao: z
		.string({
			error: zodTypeError({ required: "Data de inserção da atividade não informada.", invalidType: "Tipo não válido para a data de inserção da atividade." }),
		})
		.datetime({ message: "Formato inválido para a data de inserção da atividade." }),
	autor: z.object({
		id: z.string({
			error: zodTypeError({ required: "ID do criador da ativade não informado.", invalidType: "Tipo não válido para id do criador da ativade." }),
		}),
		nome: z.string({
			error: zodTypeError({ required: "Nome do criador da ativade não informado.", invalidType: "Tipo não válido para nome do criador da ativade." }),
		}),
		avatar_url: z.string().optional().nullable(),
	}),
});

const ActivityEntitySchema = z.object({
	_id: z.instanceof(ObjectId),
	titulo: z.string(), // resume of the activity
	descricao: z.string(), // description of what to be done
	responsaveis: z.array(ResponsibleSchema),
	projeto: z.object({
		id: z.string().optional().nullable(),
		nome: z.string().optional().nullable(),
		identificador: z.string().optional().nullable(),
	}),
	subatividades: z.array(
		z.object({
			titulo: z.string(),
			descricao: z.string(),
			dataVencimento: z.string().datetime().optional().nullable(),
			dataConclusao: z.string().datetime().optional().nullable(),
			responsavel: ResponsibleSchema.optional().nullable(),
			dataInsercao: z.string(),
		}),
	),
	dataVencimento: z.string().datetime().optional().nullable(),
	dataConclusao: z.string().datetime().optional().nullable(),
	dataInsercao: z.string().datetime(),
	autor: z.object({
		id: z.string(),
		nome: z.string(),
		avatar_url: z.string().optional().nullable(),
	}),
});

export type TActivity = z.infer<typeof GeneralActivitySchema>;

export type TActivityEntity = z.infer<typeof ActivityEntitySchema>;

export type TActivityDTO = TActivity & { _id: string };
