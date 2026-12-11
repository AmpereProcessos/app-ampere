import { z } from "zod";
import { AuthorSchema } from "./users";
import { zodTypeError } from "@/lib/zod-errors";

export const TagSchema = z.object({
	titulo: z.string({
		error: zodTypeError({ required: "Título da tag não informado.", invalidType: "Tipo não válido para o título da tag." }),
	}),
	cores: z.object({
		primaria: z.string({
			error: zodTypeError({ required: "Código da cor da etiqueta não fornecido.", invalidType: "Tipo não válido para o código de cor da etiqueta." }),
		}),
		secundaria: z.string({
			error: zodTypeError({ required: "Código da cor secundária da etiqueta não fornecido.", invalidType: "Tipo não válido para o código de cor secundária da etiqueta." }),
		}),
	}),
	entidades: z.object({
		oportunidades: z
			.boolean({
				error: zodTypeError({ required: "Flag para liberação da etiqueta à oportunidades não definida.", invalidType: "Tipo não válido para a flag de liberação da etiqueta à oportunidades." }),
			})
			.optional()
			.nullable(),
		propostas: z
			.boolean({
				error: zodTypeError({ required: "Flag para liberação da etiqueta à propostas não definida.", invalidType: "Tipo não válido para a flag de liberação da etiqueta à propostas." }),
			})
			.optional()
			.nullable(),
		compras: z
			.boolean({
				error: zodTypeError({ required: "Flag para liberação da etiqueta à compras não definida.", invalidType: "Tipo não válido para a flag de liberação da etiqueta à compras." }),
			})
			.optional()
			.nullable(),
		projetos: z
			.boolean({
				error: zodTypeError({ required: "Flag para liberação da etiqueta à projetos não definida.", invalidType: "Tipo não válido para a flag de liberação da etiqueta à projetos." }),
			})
			.optional()
			.nullable(),
		ordensServico: z
			.boolean({
				error: zodTypeError({ required: "Flag para liberação da etiqueta à ordens de serviço não definida.", invalidType: "Tipo não válido para a flag de liberação da etiqueta à ordens de serviço." }),
			})
			.optional()
			.nullable(),
	}),
	autor: AuthorSchema,
	dataInsercao: z.string({
		error: zodTypeError({ required: "Data de inserção da tag não informada.", invalidType: "Tipo não válido para a data de inserção." }),
	}),
});

export type TTag = z.infer<typeof TagSchema>;
export type TTagDTO = TTag & { _id: string };
