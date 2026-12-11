import { z } from "zod";
import { zodTypeError } from "@/lib/zod-errors";

export const SessionSchema = z.object({
	sessaoId: z.string({ error: zodTypeError({ required: "Sessão não informada.", invalidType: "Tipo não válido para sessão." }) }),
	usuarioId: z.string({ error: zodTypeError({ required: "Usuário não informado.", invalidType: "Tipo não válido para o usuário." }) }),
	dataExpiracao: z
		.string({ error: zodTypeError({ required: "Data de expiração não informada.", invalidType: "Tipo não válido para data de expiração." }) })
		.datetime({ message: "Formato inválido para data de expiração." }),
});

export type TSession = z.infer<typeof SessionSchema>;
