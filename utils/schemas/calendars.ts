import { z } from "zod";
import { zodTypeError } from "@/lib/zod-errors";

export const CalendarSchema = z.object({
	nome: z.string({ error: zodTypeError({ required: "Nome do calendário não informado.", invalidType: "Tipo não válido para o nome do calendário." }) }).min(1),
	descricao: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para a descrição do calendário." }) }).optional().nullable(),
	googleCalendarId: z.string({
		error: zodTypeError({ required: "ID do calendário do Google não informado.", invalidType: "Tipo não válido para o ID do calendário do Google." }),
	}),
	googleRefreshToken: z.string({
		error: zodTypeError({ required: "Token de refresh do Google não informado.", invalidType: "Tipo não válido para o token de refresh do Google." }),
	}),
	autorId: z.string({ error: zodTypeError({ required: "ID do autor não informado.", invalidType: "Tipo não válido para o ID do autor." }) }),
	dataInsercao: z.date({ error: zodTypeError({ invalidType: "Tipo não válido para a data de inserção do calendário." }) }).optional(),
});

export type TCalendar = z.infer<typeof CalendarSchema>;
export type TCalendarDTO = TCalendar & { _id: string };
