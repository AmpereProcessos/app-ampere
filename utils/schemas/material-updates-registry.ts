import type { ObjectId } from "mongodb";
import { z } from "zod";
import { zodTypeError } from "@/lib/zod-errors";

export const MaterialUpdateRegistryType = z.union(
	[z.literal("RETIRADA"), z.literal("DEVOLUÇÃO"), z.literal("ENTRADA"), z.literal("ALTERAÇÃO MANUAL")],
	{
		error: zodTypeError({ required: "Tipo de atualização do material não informado.", invalidType: "Tipo não válido para o tipo de atualização do material." }),
	},
);
const GeneralMaterialUpdateRegistry = z.object({
	alteracao: z.number(),
	tipo: MaterialUpdateRegistryType,
	idFormulario: z.string().optional().nullable(),
	formulario: z
		.object({
			id: z
				.string({ error: zodTypeError({ required: "Referência do formulário não informada.", invalidType: "Tipo não válido para a referência do formulário." }) })
				.optional()
				.nullable(),
			titulo: z
				.string({ error: zodTypeError({ required: "Título do formulário não informado.", invalidType: "Tipo não válido para o título do formulário." }) })
				.optional()
				.nullable(),
		})
		.optional()
		.nullable(),
	idCompra: z.string().optional().nullable(),
	compra: z
		.object({
			id: z.string().optional().nullable(),
			titulo: z.string().optional().nullable(),
		})
		.optional()
		.nullable(),
	material: z.object({
		id: z.string(),
		nome: z.string(),
	}),
	projeto: z.object({
		id: z.string().optional().nullable(),
		nome: z.string().optional().nullable(),
	}),
	qtdeAnterior: z.number().optional().nullable(),
	qtdeNovo: z.number().optional().nullable(),
	precoAnterior: z.number().optional().nullable(),
	precoNovo: z.number().optional().nullable(),
	autor: z.object({
		id: z.string(),
		nome: z.string(),
		avatar_url: z.string().optional().nullable(),
	}),
	dataInsercao: z.string().datetime(),
});

const InsertMaterialUpdateRegistrySchema = z.object({
	alteracao: z.number({ error: zodTypeError({ required: "Alteração não informada.", invalidType: "Tipo não válido para alteração." }) }),
	tipo: MaterialUpdateRegistryType,
	idFormulario: z
		.string({ error: zodTypeError({ required: "Referência do formulário não informada.", invalidType: "Tipo não válido para a referência do formulário." }) })
		.optional()
		.nullable(),
	formulario: z
		.object({
			id: z
				.string({ error: zodTypeError({ required: "Referência do formulário não informada.", invalidType: "Tipo não válido para a referência do formulário." }) })
				.optional()
				.nullable(),
			titulo: z
				.string({ error: zodTypeError({ required: "Título do formulário não informado.", invalidType: "Tipo não válido para o título do formulário." }) })
				.optional()
				.nullable(),
		})
		.optional()
		.nullable(),
	idCompra: z
		.string({ error: zodTypeError({ required: "Referência da compra não informada.", invalidType: "Tipo não válido para a referência da compra." }) })
		.optional()
		.nullable(),
	compra: z
		.object({
			id: z.string().optional().nullable(),
			titulo: z.string().optional().nullable(),
		})
		.optional()
		.nullable(),
	material: z.object({
		id: z.string({ error: zodTypeError({ required: "Referência do material não informada.", invalidType: "Tipo não válido para a referência material." }) }),
		nome: z.string(),
	}),
	projeto: z.object({
		id: z
			.string({ error: zodTypeError({ required: "Nome do projeto não informado.", invalidType: "Tipo não válido para o nome do projeto." }) })
			.optional()
			.nullable(),
		nome: z
			.string({ error: zodTypeError({ required: "Nome do projeto não informado.", invalidType: "Tipo não válido para o nome do projeto." }) })
			.optional()
			.nullable(),
	}),
	qtdeAnterior: z
		.number({ error: zodTypeError({ required: "Quantidade anterior não informada.", invalidType: "Tipo não válido para quantidade anterior." }) })
		.optional()
		.nullable(),
	qtdeNovo: z
		.number({ error: zodTypeError({ required: "Nova quantidade não informada.", invalidType: "Tipo não válido para nova quantidade." }) })
		.optional()
		.nullable(),
	precoAnterior: z
		.number({ error: zodTypeError({ required: "Preço anterior não informada.", invalidType: "Tipo não válido para preço anterior." }) })
		.optional()
		.nullable(),
	precoNovo: z.number({ error: zodTypeError({ required: "Preço novo não informada.", invalidType: "Tipo não válido para preço novo." }) }).optional().nullable(),
	autor: z.object({
		id: z.string({
			error: zodTypeError({ required: "Referência do autor da alteração não informado.", invalidType: "Tipo não válido para a referência do autor da alteração." }),
		}),
		nome: z.string({
			error: zodTypeError({ required: "Nome do autor da alteração não informado.", invalidType: "Tipo não válido para o nome do autor da alteração." }),
		}),
		avatar_url: z.string().optional().nullable(),
	}),
	dataInsercao: z.string().datetime(),
});

export type TMaterialUpdateRegistry = z.infer<typeof GeneralMaterialUpdateRegistry>;
export type TMaterialUpdateRegistryDTO = TMaterialUpdateRegistry & { _id: string };
export type TMaterialUpdateRegistryEntity = TMaterialUpdateRegistry & { _id: ObjectId };
