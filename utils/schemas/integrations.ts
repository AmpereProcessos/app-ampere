import { z } from "zod";
import { AuthorSchema } from "./users";
import { zodTypeError } from "@/lib/zod-errors";

const IntegrationIdentifierEnumSchema = z.enum(["CONTA_AZUL", "WHATSAPP", "CONTA_AZUL_V2"]);

export const ContaAzulIntegrationDataSchema = z.object({
	tipo: z.enum(["CONTA_AZUL"]),
	tokenRefresh: z.string({ error: zodTypeError({ required: "Token de atualização não informado.", invalidType: "Tipo não válido para token de atualização." }) }),
	tokenAcesso: z.string({ error: zodTypeError({ required: "Token de acesso não informado.", invalidType: "Tipo não válido para token de acesso." }) }),
	dataExpiracao: z.string({ error: zodTypeError({ required: "Expiração do token não informada.", invalidType: "Tipo não válido para a expiração do token." }) }),
});

export const ContaAzulV2IntegrationDataSchema = z.object({
	tipo: z.enum(["CONTA_AZUL_V2"]),
	tokenRefresh: z.string({ error: zodTypeError({ required: "Token de atualização não informado.", invalidType: "Tipo não válido para token de atualização." }) }),
	tokenAcesso: z.string({ error: zodTypeError({ required: "Token de acesso não informado.", invalidType: "Tipo não válido para token de acesso." }) }),
	dataExpiracao: z.string({ error: zodTypeError({ required: "Expiração do token não informada.", invalidType: "Tipo não válido para a expiração do token." }) }),
});

export const WhatsappIntegrationDataSchema = z.object({
	tipo: z.enum(["WHATSAPP"]),
	token: z.string({ error: zodTypeError({ required: "Token não informado.", invalidType: "Tipo não válido para token." }) }),
	dataExpiracao: z.string({ error: zodTypeError({ required: "Expiração do token não informada.", invalidType: "Tipo não válido para a expiração do token." }) }),
	metaAutorAppId: z.string({ error: zodTypeError({ required: "ID do autor não informado.", invalidType: "Tipo não válido para ID do autor." }) }),
	metaEscopo: z.array(z.string({ error: zodTypeError({ required: "Escopo não informado.", invalidType: "Tipo não válido para escopo." }) })),
	telefones: z.array(
		z.object({
			nome: z.string({ error: zodTypeError({ required: "Nome não informado.", invalidType: "Tipo não válido para nome." }) }),
			whatsappBusinessAccountId: z.string({
				error: zodTypeError({ required: "ID da conta do WhatsApp Business não informado.", invalidType: "Tipo não válido para ID da conta do WhatsApp Business." }),
			}),
			whatsappTelefoneId: z.string({
				error: zodTypeError({ required: "ID do telefone do WhatsApp não informado.", invalidType: "Tipo não válido para ID do telefone do WhatsApp." }),
			}),
			numero: z.string({ error: zodTypeError({ required: "Número não informado.", invalidType: "Tipo não válido para número." }) }),
		}),
	),
});
export type TWhatsappIntegrationData = z.infer<typeof WhatsappIntegrationDataSchema>;
export const IntegrationSchema = z.object({
	identificador: IntegrationIdentifierEnumSchema,
	dados: z.discriminatedUnion("tipo", [ContaAzulIntegrationDataSchema, WhatsappIntegrationDataSchema, ContaAzulV2IntegrationDataSchema]),
	autor: AuthorSchema,
	dataInsercao: z
		.string({ error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo não válido para a data de inserção." }) })
		.datetime({ message: "Formato inválido para a data de inserção." }),
});
export type TIntegration = z.infer<typeof IntegrationSchema>;
