import z from "zod";
import { AuthorSchema } from "./users";
import { zodTypeError } from "@/lib/zod-errors";

export const ContractTemplateSchema = z.object({
	titulo: z.string({
		error: zodTypeError({ required: "Título não informado", invalidType: "Tipo inválido para título" }),
	}),
	descricao: z.string({
		error: zodTypeError({ required: "Descrição não informada", invalidType: "Tipo inválido para descrição" }),
	}),
	conteudo: z.string({
		error: zodTypeError({ required: "Conteúdo não informado", invalidType: "Tipo inválido para conteúdo" }),
	}),
	autor: AuthorSchema,
	dataInsercao: z
		.string({
			error: zodTypeError({ invalidType: "Tipo inválido para data de inserção" }),
		})
		.datetime({ message: "Tipo inválido para data de inserção" }),
});
export type TContractTemplate = z.infer<typeof ContractTemplateSchema>;
