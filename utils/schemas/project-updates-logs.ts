import { z } from "zod";
import { zodTypeError } from "@/lib/zod-errors";

const GeneralProjectUpdateLog = z.object({
	idProjetoAlterado: z.string({
		error: zodTypeError({ required: "ID de referência do projeto alterado não informado.", invalidType: "Tipo não válido para o ID de referência do projeto alterado." }),
	}),
	alteracoes: z.record(z.string(), z.any(), { error: zodTypeError({ required: "Alterações não informadas.", invalidType: "Tipo inválido para alterações." }) }),
	autor: z.object({
		id: z.string({
			error: zodTypeError({ required: "ID de referência do autor da alteração não informado.", invalidType: "Tipo inválido para o ID de referência do autor." }),
		}),
		nome: z.string({
			error: zodTypeError({ required: "Nome do autor da alteração não informado.", invalidType: "Tipo inválido para o nome do autor." }),
		}),
		avatar_url: z
			.string({
				error: zodTypeError({ required: "Avatar do autor da alteração não informado.", invalidType: "Tipo inválido para o avatar do autor." }),
			})
			.optional()
			.nullable(),
	}),
	dataAlteracao: z
		.string({ error: zodTypeError({ required: "Data de alteração não fornecida.", invalidType: "Tipo inválido para data de alteração." }) })
		.datetime({ message: "Formato inválido para data de alteração." }),
	dataAlteracaoFormatada: z.string({
		error: zodTypeError({ required: "Data de alteração não fornecida.", invalidType: "Tipo inválido para data de alteração." }),
	}),
});

export type TProjectUpdateLog = z.infer<typeof GeneralProjectUpdateLog>;
export type TProjectUpdateLogDTO = TProjectUpdateLog & { _id: string };
