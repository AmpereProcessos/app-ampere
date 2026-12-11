import z from "zod";
import { AuthorSchema } from "./users";
import { zodTypeError } from "@/lib/zod-errors";

export const CertificationSchema = z.object(
	{
		titulo: z.string({
			error: zodTypeError({ required: "Título da certificação não informado.", invalidType: "Tipo não válido para o título da certificação." }),
		}),
		descricao: z.string({
			error: zodTypeError({ required: "Descrição da certificação não informada.", invalidType: "Tipo não válido para a descrição da certificação." }),
		}),
		validade: z.object({
			medida: z.enum(["DIAS", "SEMANAS", "MESES", "ANOS"]),
			valor: z.number({
				error: zodTypeError({ required: "Valor da validade da certificação não informado.", invalidType: "Tipo não válido para o valor da validade da certificação." }),
			}),
		}),
		autor: AuthorSchema,
		dataInsercao: z
			.string({
				error: zodTypeError({ required: "Data de inserção da certificação não informada.", invalidType: "Tipo não válido para a data de inserção da certificação." }),
			})
			.datetime({ message: "Tipo não válido para a data de inserção da certificação." }),
	},
	{
		error: zodTypeError({ required: "Dados da certificação não informados.", invalidType: "Tipo não válido para os dados da certificação." }),
	},
);
export type TCertification = z.infer<typeof CertificationSchema>;

export const CertificationReferenceSchema = z.object(
	{
		certificacao: z.object(
			{
				id: z.string({
					error: zodTypeError({ required: "ID da certificação não informado.", invalidType: "Tipo não válido para o ID da certificação." }),
				}),
				titulo: z.string({
					error: zodTypeError({ required: "Título da certificação não informado.", invalidType: "Tipo não válido para o título da certificação." }),
				}),
			},
			{
				error: zodTypeError({ required: "Dados da certificação não informados.", invalidType: "Tipo não válido para os dados da certificação." }),
			},
		),
		documento: z.object(
			{
				id: z.string({
					error: zodTypeError({ required: "ID do documento não informado.", invalidType: "Tipo não válido para o ID do documento." }),
				}),

				titulo: z.string({
					error: zodTypeError({ required: "Título do documento não informado.", invalidType: "Tipo não válido para o título do documento." }),
				}),
				formato: z.string({
					error: zodTypeError({ required: "Formato do documento não informado.", invalidType: "Tipo não válido para o formato do documento." }),
				}),
				url: z.string({
					error: zodTypeError({ required: "URL do documento não informada.", invalidType: "Tipo não válido para a URL do documento." }),
				}),
			},
			{
				error: zodTypeError({ required: "Dados do documento não informados.", invalidType: "Tipo não válido para os dados do documento." }),
			},
		),
		dataInicio: z
			.string({
				error: zodTypeError({ required: "Data de início da certificação não informada.", invalidType: "Tipo não válido para a data de início da certificação." }),
			})
			.datetime({ message: "Tipo não válido para a data de início da certificação." }),
		dataFim: z
			.string({
				error: zodTypeError({ required: "Data de fim da certificação não informada.", invalidType: "Tipo não válido para a data de fim da certificação." }),
			})
			.datetime({ message: "Tipo não válido para a data de fim da certificação." }),
		notificados: z.array(
			z.object({
				id: z.string({
					error: zodTypeError({ required: "ID do usuário a ser notificado da certificação não informado.", invalidType: "Tipo não válido para o ID do usuário a ser notificado da certificação." }),
				}),
				nome: z.string({
					error: zodTypeError({ required: "Nome do usuário a ser notificado da certificação não informado.", invalidType: "Tipo não válido para o nome do usuário a ser notificado da certificação." }),
				}),
				email: z.string({
					error: zodTypeError({ required: "Email do usuário a ser notificado da certificação não informado.", invalidType: "Tipo não válido para o email do usuário a ser notificado da certificação." }),
				}),
				avatar_url: z
					.string({
						error: zodTypeError({ invalidType: "Tipo não válido para a URL do avatar do usuário a ser notificado da certificação." }),
					})
					.optional()
					.nullable(),
			}),
		),
	},
	{
		error: zodTypeError({ required: "Dados da referência da certificação não informados.", invalidType: "Tipo não válido para os dados da referência da certificação." }),
	},
);
export type TCertificationReference = z.infer<typeof CertificationReferenceSchema>;
