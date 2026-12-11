import { z } from "zod";
import { AuthorSchema } from "./users";
import { zodTypeError } from "@/lib/zod-errors";

const WarehouseFormularyMaterialSchema = z.object({
	id: z.string({ error: zodTypeError({ invalidType: "Tipo inválido para o ID do material." }) }).optional().nullable(),
	nome: z.string({
		error: zodTypeError({ required: "Nome do material não informado.", invalidType: "Tipo inválido para o nome do material." }),
	}),
	preco: z.number({
		error: zodTypeError({ required: "Preço do material não informado.", invalidType: "Tipo inválido para o preço do material." }),
	}),
	idExterno: z
		.string({
			error: zodTypeError({ invalidType: "Tipo inválido para o ID externo do material." }),
		})
		.optional()
		.nullable(),
	grandeza: z
		.string({
			error: zodTypeError({ invalidType: "Tipo inválido para a grandeza do material." }),
		})
		.optional()
		.nullable(),
	qtdeRetirada: z.number({
		error: zodTypeError({ required: "Quantidade retirada do material não informada.", invalidType: "Tipo inválido para a quantidade retirada do material." }),
	}),
	qtdeRetiradaEfetivada: z.number({
		error: zodTypeError({ required: "Quantidade retirada efetivada do material não informada.", invalidType: "Tipo inválido para a quantidade retirada efetivada do material." }),
	}),
	qtdeDevolucao: z.number({
		error: zodTypeError({ required: "Quantidade devolvida do material não informada.", invalidType: "Tipo inválido para a quantidade devolvida do material." }),
	}),
	qtdeDevolucaoEfetivada: z.number({
		error: zodTypeError({ required: "Quantidade devolvida efetivada do material não informada.", invalidType: "Tipo inválido para a quantidade devolvida efetivada do material." }),
	}),
});

export const WarehouseFormularySchema = z.object({
	titulo: z.string({ error: zodTypeError({ required: "Titulo do formulário não informado.", invalidType: "Tipo não válido para o tipo do formulário." }) }),
	categoria: z.string({
		error: zodTypeError({ required: "Categoria do formulário não informada.", invalidType: "Tipo não válido para a categoria do formulário." }),
	}),
	responsaveis: z.string({
		error: zodTypeError({ required: "Responsáveis do formulário não informados.", invalidType: "Tipo não válido para os responsáveis." }),
	}),
	projeto: z.object({
		id: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do projeto de referência." }) }).optional().nullable(),
		nome: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome do projeto de referência." }) }).optional().nullable(),
		identificador: z
			.union([z.string(), z.number()], { error: zodTypeError({ invalidType: "Tipo não válido para o identificador do projeto de referência." }) })
			.optional()
			.nullable(),
	}),
	localizacao: z.object({
		cep: z.union([z.string(), z.number()], { error: zodTypeError({ invalidType: "Tipo inválido para CEP da localização." }) }).optional().nullable(),
		uf: z.string({ error: zodTypeError({ invalidType: "Tipo inválido para a UF da localização." }) }).optional().nullable(),
		cidade: z.string({ error: zodTypeError({ invalidType: "Tipo inválido para a cidade da localização." }) }).optional().nullable(),
		bairro: z.string({ error: zodTypeError({ invalidType: "Tipo inválido para o bairro da localização." }) }),
		endereco: z.string({ error: zodTypeError({ invalidType: "Tipo inválido para o endereço da localização." }) }),
		numeroOuIdentificador: z.string({ error: zodTypeError({ invalidType: "Tipo inválido para o número/identificador da localização." }) }),
		complemento: z.string({ error: zodTypeError({ invalidType: "Tipo inválido para o complemento da localização." }) }),
		distancia: z.number().optional().nullable(),
	}),
	materiais: z.array(WarehouseFormularyMaterialSchema),
	autor: AuthorSchema,
	dataEfetivacao: z
		.string({
			error: zodTypeError({ invalidType: "Tipo inválido para a data de efetivação." }),
		})
		.datetime({
			message: "Formato inválido para data de efetivação.",
		})
		.optional()
		.nullable(),
	dataInsercao: z
		.string({
			error: zodTypeError({ invalidType: "Tipo inválido para a data de inserção." }),
		})
		.datetime({
			message: "Formato inválido para data de inserção.",
		})
		.optional()
		.nullable(),
});

export const TransactionalWarehouseFormularySchema = WarehouseFormularySchema.omit({
	autor: true,
}).extend({
	materiais: z.array(
		WarehouseFormularyMaterialSchema.omit({
			qtdeDevolucaoEfetivada: true,
			qtdeRetiradaEfetivada: true,
		}),
	),
});
export type TNewWarehouseFormulary = z.infer<typeof WarehouseFormularySchema>;
export type TNewWarehouseFormularyDTO = TNewWarehouseFormulary & { _id: string };
export type TTransactionalWarehouseFormulary = z.infer<typeof TransactionalWarehouseFormularySchema>;
