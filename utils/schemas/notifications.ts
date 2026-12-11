import { ObjectId } from "mongodb";
import { z } from "zod";
import { zodTypeError } from "@/lib/zod-errors";

const GeneralNotificationSchema = z.object({
	remetente: z.string(),
	remetenteId: z.string().optional().nullable(),
	destinatario: z.string(),
	projetoReferencia: z.union([z.number(), z.string()]).optional().nullable(),
	nomeDoProjeto: z.string().optional().nullable(),
	mensagem: z.string(),
	lido: z.boolean(),
	dataDeEnvio: z.union([z.string(), z.date()]),
	dataDeLeitura: z.union([z.string(), z.date()]).optional().nullable(),
});
export const InsertNotificationSchema = z.object({
	remetente: z.string({ error: zodTypeError({ required: "Remetente não informado.", invalidType: "Tipo não válido para remetente." }) }),
	remetenteId: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do remetente." }) }).optional().nullable(),
	destinatario: z.string({ error: zodTypeError({ required: "Destinatário não informado.", invalidType: "Tipo não válido para destinatário." }) }),
	projetoReferencia: z
		.union([z.number(), z.string()], {
			error: zodTypeError({ required: "Projeto referência não informado.", invalidType: "Tipo não válido para projeto referência." }),
		})
		.optional()
		.nullable(),
	nomeDoProjeto: z
		.string({ error: zodTypeError({ required: "Nome do projeto não informado.", invalidType: "Tipo não válido para nome do projeto." }) })
		.optional()
		.nullable(),
	mensagem: z
		.string({
			error: zodTypeError({ required: "Mensagem não informada.", invalidType: "Tipo não válido para mensagem." }),
		})
		.min(3, "Digite uma mensagem de ao menos 3 letras."),
	lido: z.boolean({ error: zodTypeError({ required: "Status de leitura não informado.", invalidType: "Tipo não válido para status de leitura." }) }),
	dataDeEnvio: z.union([z.date(), z.string()], {
		error: zodTypeError({ required: "Data de envio não informada.", invalidType: "Tipo não válido para data de envio." }),
	}),
	dataDeLeitura: z
		.union([z.date(), z.string()], {
			error: zodTypeError({ required: "Data de envio não informada.", invalidType: "Tipo não válido para data de envio." }),
		})
		.optional()
		.nullable(),
});

const NotificationEntitySchema = z.object({
	_id: z.instanceof(ObjectId),
	remetente: z.string(),
	remetenteId: z.string().optional().nullable(),
	destinatario: z.string(),
	projetoReferencia: z.union([z.number(), z.string()]).optional().nullable(),
	nomeDoProjeto: z.string().optional().nullable(),
	mensagem: z.string(),
	lido: z.boolean(),
	dataDeEnvio: z.union([z.string(), z.date()]),
	dataDeLeitura: z.union([z.string(), z.date()]).optional().nullable(),
});

export type TNotification = z.infer<typeof GeneralNotificationSchema>;

export type TNotificationDTO = TNotification & { _id: string };
