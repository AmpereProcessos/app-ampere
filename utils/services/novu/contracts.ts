// Shared notification contracts must not import the workflow runtime.
import { z } from "zod";
import { zodTypeError } from "@/lib/zod-errors";

export const NOVU_WORKFLOW_IDS = {
	NOTIFY_GENERAL_NOTIFICATION: "notify-general-notification",
};

export const GeneralNotificationPayloadSchema = z.object({
	subject: z.string({
		error: zodTypeError({ required: "Assunto não informado.", invalidType: "Tipo não válido para assunto." }),
	}),
	body: z.string({
		error: zodTypeError({ required: "Corpo não informado.", invalidType: "Tipo não válido para corpo." }),
	}),
	text: z.string({
		error: zodTypeError({ required: "Texto não informado.", invalidType: "Tipo não válido para texto." }),
	}),
	primaryAction: z
		.object({
			label: z.string({
				error: zodTypeError({ required: "Label não informado.", invalidType: "Tipo não válido para label." }),
			}),
			redirectUrl: z.string({
				error: zodTypeError({ required: "URL de redirecionamento não informada.", invalidType: "Tipo não válido para URL de redirecionamento." }),
			}),
		})
		.optional()
		.nullable(),
	authorAvatarUrl: z
		.string({
			error: zodTypeError({ required: "URL do avatar do autor não informada.", invalidType: "Tipo não válido para URL do avatar do autor." }),
		})
		.optional(),
	sendSMS: z
		.boolean({
			error: zodTypeError({ invalidType: "Tipo não válido para envio de SMS." }),
		})
		.optional(),
	sendEmail: z
		.boolean({
			error: zodTypeError({ invalidType: "Tipo não válido para envio de e-mail." }),
		})
		.optional(),
});
export type TGeneralNotificationPayload = z.infer<typeof GeneralNotificationPayloadSchema>;
