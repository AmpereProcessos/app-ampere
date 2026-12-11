import { z } from "zod";
import { AuthorSchema } from "./users";
import { zodTypeError } from "@/lib/zod-errors";

// Engineering Calls schema
export const EngineeringCallsSchema = z.object({
	abertura: z.string({
		error: zodTypeError({ required: "Data de abertura não informada.", invalidType: "Tipo não válido para data de abertura" }),
	}),
	anotacoes: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para anotações" }),
		})
		.optional(),
	fechamento: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para data de fechamento" }),
		})
		.optional(),
	observacoes: z.string({
		error: zodTypeError({ required: "Observações não informadas.", invalidType: "Tipo não válido para observações" }),
	}),
	projeto: z.string({
		error: zodTypeError({ required: "Projeto não informado.", invalidType: "Tipo não válido para projeto" }),
	}),
	responsavel: z.string({
		error: zodTypeError({ required: "Responsável não informado.", invalidType: "Tipo não válido para responsável" }),
	}),
	status: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para status" }),
		})
		.optional(),
	responsavelUsuario: AuthorSchema.optional().nullable(),
	tipoDoChamado: z.string({
		error: zodTypeError({ required: "Tipo do chamado não informado.", invalidType: "Tipo não válido para tipo do chamado" }),
	}),
});

export type TEngineeringCall = z.infer<typeof EngineeringCallsSchema>;
