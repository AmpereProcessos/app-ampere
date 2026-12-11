import { z } from "zod";
import { ObjectId } from "mongodb";
import { zodTypeError } from "@/lib/zod-errors";

const GeneralNotificationSchema = z.object({
	idParceiro: z.string({
		error: zodTypeError({ required: "ID de referência do parceiro.", invalidType: "Tipo não válido para o ID de referência do parceiro." }),
	}),
	remetente: z.object({
		id: z
			.string({ error: zodTypeError({ required: "ID de referência do remetente não fornecido.", invalidType: "Tipo não válido para o ID do remetente." }) })
			.optional()
			.nullable(),
		nome: z.string({ error: zodTypeError({ required: "Nome do remetente não fornecido.", invalidType: "Tipo não válido para o nome do remetente." }) }),
		avatar_url: z.string({ error: zodTypeError({ invalidType: "Avatar do remetente não fornecido." }) }).optional().nullable(),
	}),
	destinatarios: z.array(
		z.object({
			id: z.string({
				error: zodTypeError({ required: "ID de referência do destinatário não fornecido.", invalidType: "Tipo não válido para o ID do destinatário." }),
			}),
			nome: z.string({ error: zodTypeError({ required: "Nome do destinatário não fornecido.", invalidType: "Tipo não válido para o nome do destinatário." }) }),
			avatar_url: z.string({ error: zodTypeError({ invalidType: "Avatar do destinatário não fornecido." }) }).optional().nullable(),
		}),
	),
	oportunidade: z.object({
		id: z
			.string({
				error: zodTypeError({ required: "ID de referência da oportunidade da notificação não informada.", invalidType: "Tipo não válido para o ID de referência da oportunidade." }),
			})
			.optional()
			.nullable(),
		nome: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome da oportunidade referência." }) }).optional().nullable(),
		identificador: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o identificador da oportunidade referência." }) }).optional().nullable(),
	}),
	mensagem: z.string({
		error: zodTypeError({ required: "Mensagem da notificação não informada.", invalidType: "Tipo não válido para  a mensagem da notificação." }),
	}),
	recebimentos: z.array(
		z.object({
			id: z.string({ error: zodTypeError({ required: "ID do recebedor não informado.", invalidType: "Tipo não válido para o ID do recebedor." }) }),
			nome: z.string({ error: zodTypeError({ required: "Nome do recebedor não informado.", invalidType: "Tipo não válido para o nome do recebedor." }) }),
			avatar_url: z.string({ error: zodTypeError({ invalidType: "Tipo inválido para o avatar do usuário recebedor." }) }).optional().nullable(),
			dataLeitura: z
				.string({ error: zodTypeError({ required: "Date de recebimento não informada.", invalidType: "Tipo não válido para a data de recebimento." }) })
				.datetime(),
		}),
	),
	dataInsercao: z
		.string({ error: zodTypeError({ required: "Data de inserção da notificação não informada.", invalidType: "Tipo não válido para a data de inserção." }) })
		.datetime(),
});

export const InsertNotificationSchema = z.object({
	idParceiro: z.string({
		error: zodTypeError({ required: "ID de referência do parceiro.", invalidType: "Tipo não válido para o ID de referência do parceiro." }),
	}),
	remetente: z.object({
		id: z
			.string({ error: zodTypeError({ required: "ID de referência do remetente não fornecido.", invalidType: "Tipo não válido para o ID do remetente." }) })
			.optional()
			.nullable(),
		nome: z.string({ error: zodTypeError({ required: "Nome do remetente não fornecido.", invalidType: "Tipo não válido para o nome do remetente." }) }),
		avatar_url: z.string({ error: zodTypeError({ invalidType: "Avatar do remetente não fornecido." }) }).optional().nullable(),
	}),
	destinatarios: z.array(
		z.object({
			id: z.string({
				error: zodTypeError({ required: "ID de referência do destinatário não fornecido.", invalidType: "Tipo não válido para o ID do destinatário." }),
			}),
			nome: z.string({ error: zodTypeError({ required: "Nome do destinatário não fornecido.", invalidType: "Tipo não válido para o nome do destinatário." }) }),
			avatar_url: z.string({ error: zodTypeError({ invalidType: "Avatar do destinatário não fornecido." }) }).optional().nullable(),
		}),
	),
	oportunidade: z.object({
		id: z
			.string({
				error: zodTypeError({ required: "ID de referência da oportunidade da notificação não informada.", invalidType: "Tipo não válido para o ID de referência da oportunidade." }),
			})
			.optional()
			.nullable(),
		nome: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome da oportunidade referência." }) }).optional().nullable(),
		identificador: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o identificador da oportunidade referência." }) }).optional().nullable(),
	}),
	mensagem: z.string({
		error: zodTypeError({ required: "Mensagem da notificação não informada.", invalidType: "Tipo não válido para  a mensagem da notificação." }),
	}),
	recebimentos: z.array(
		z.object({
			id: z.string({ error: zodTypeError({ required: "ID do recebedor não informado.", invalidType: "Tipo não válido para o ID do recebedor." }) }),
			nome: z.string({ error: zodTypeError({ required: "Nome do recebedor não informado.", invalidType: "Tipo não válido para o nome do recebedor." }) }),
			avatar_url: z.string({ error: zodTypeError({ invalidType: "Tipo inválido para o avatar do usuário recebedor." }) }).optional().nullable(),
			dataLeitura: z
				.string({ error: zodTypeError({ required: "Date de recebimento não informada.", invalidType: "Tipo não válido para a data de recebimento." }) })
				.datetime(),
		}),
	),
	dataInsercao: z
		.string({ error: zodTypeError({ required: "Data de inserção da notificação não informada.", invalidType: "Tipo não válido para a data de inserção." }) })
		.datetime(),
});

const NotificationEntitySchema = z.object({
	_id: z.instanceof(ObjectId),
	idParceiro: z.string({
		error: zodTypeError({ required: "ID de referência do parceiro.", invalidType: "Tipo não válido para o ID de referência do parceiro." }),
	}),
	remetente: z.object({
		id: z
			.string({ error: zodTypeError({ required: "ID de referência do remetente não fornecido.", invalidType: "Tipo não válido para o ID do remetente." }) })
			.optional()
			.nullable(),
		nome: z.string({ error: zodTypeError({ required: "Nome do remetente não fornecido.", invalidType: "Tipo não válido para o nome do remetente." }) }),
		avatar_url: z.string({ error: zodTypeError({ invalidType: "Avatar do remetente não fornecido." }) }).optional().nullable(),
	}),
	destinatarios: z.array(
		z.object({
			id: z.string({
				error: zodTypeError({ required: "ID de referência do destinatário não fornecido.", invalidType: "Tipo não válido para o ID do destinatário." }),
			}),
			nome: z.string({ error: zodTypeError({ required: "Nome do destinatário não fornecido.", invalidType: "Tipo não válido para o nome do destinatário." }) }),
			avatar_url: z.string({ error: zodTypeError({ invalidType: "Avatar do destinatário não fornecido." }) }).optional().nullable(),
		}),
	),
	oportunidade: z.object({
		id: z
			.string({
				error: zodTypeError({ required: "ID de referência da oportunidade da notificação não informada.", invalidType: "Tipo não válido para o ID de referência da oportunidade." }),
			})
			.optional()
			.nullable(),
		nome: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome da oportunidade referência." }) }).optional().nullable(),
		identificador: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o identificador da oportunidade referência." }) }).optional().nullable(),
	}),
	mensagem: z.string({
		error: zodTypeError({ required: "Mensagem da notificação não informada.", invalidType: "Tipo não válido para  a mensagem da notificação." }),
	}),
	recebimentos: z.array(
		z.object({
			id: z.string({ error: zodTypeError({ required: "ID do recebedor não informado.", invalidType: "Tipo não válido para o ID do recebedor." }) }),
			nome: z.string({ error: zodTypeError({ required: "Nome do recebedor não informado.", invalidType: "Tipo não válido para o nome do recebedor." }) }),
			avatar_url: z.string({ error: zodTypeError({ invalidType: "Tipo inválido para o avatar do usuário recebedor." }) }).optional().nullable(),
			dataLeitura: z
				.string({ error: zodTypeError({ required: "Date de recebimento não informada.", invalidType: "Tipo não válido para a data de recebimento." }) })
				.datetime(),
		}),
	),
	dataInsercao: z
		.string({ error: zodTypeError({ required: "Data de inserção da notificação não informada.", invalidType: "Tipo não válido para a data de inserção." }) })
		.datetime(),
});

export type TNotification = z.infer<typeof GeneralNotificationSchema>;
export type TNotificationDTO = TNotification & { _id: string };
