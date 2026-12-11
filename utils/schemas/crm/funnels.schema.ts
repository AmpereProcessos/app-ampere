import { z } from "zod";
import { zodTypeError } from "@/lib/zod-errors";

export const GeneralFunnelSchema = z.object({
	nome: z.string({
		error: zodTypeError({ required: "Nome do funil não informado.", invalidType: "Tipo não válido para o nome do funil." }),
	}),
	descricao: z.string({
		error: zodTypeError({ required: "Descrição do funil não informada.", invalidType: "Tipo não válido para a descrição do funil." }),
	}),
	idParceiro: z
		.string({
			error: zodTypeError({ required: "Referência a parceiro não informada.", invalidType: "Tipo não válido para referência a parceiro." }),
		})
		.optional()
		.nullable(),
	etapas: z.array(
		z.object({
			id: z.union([z.string(), z.number()]),
			nome: z.string(),
		}),
	),
	autor: z.object({
		id: z.string(),
		nome: z.string(),
		avatar_url: z.string().optional().nullable(),
	}),
	dataInsercao: z.string(),
});

export type TFunnel = z.infer<typeof GeneralFunnelSchema>;
export type TFunnelDTO = TFunnel & { _id: string };
