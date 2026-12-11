import z from "zod";
import { AuthorSchema } from "./users";
import { zodTypeError } from "@/lib/zod-errors";

export const WhatsappTemplateHeaderSchema = z.object({
	tipo: z.enum(["text", "image", "video", "document"], {
		error: zodTypeError({ required: "Tipo de cabeçalho não informado.", invalidType: "Tipo inválido para cabeçalho." }),
	}),
	conteudo: z.string({
		error: zodTypeError({ required: "Conteúdo do cabeçalho não informado.", invalidType: "Tipo inválido para conteúdo do cabeçalho." }),
	}),
	exemplo: z
		.string({
			error: zodTypeError({ invalidType: "Tipo inválido para exemplo do cabeçalho." }),
		})
		.optional()
		.nullable(),
});

export const WhatsappTemplateBodyParameterSchema = z.object({
	nome: z.string({
		error: zodTypeError({ required: "Nome do parâmetro não informado.", invalidType: "Tipo inválido para nome do parâmetro." }),
	}),
	exemplo: z.string({
		error: zodTypeError({ required: "Exemplo do parâmetro não informado.", invalidType: "Tipo inválido para exemplo do parâmetro." }),
	}),
});

export const WhatsappTemplateBodySchema = z.object({
	conteudo: z.string({
		error: zodTypeError({ required: "Conteúdo do corpo não informado.", invalidType: "Tipo inválido para conteúdo do corpo." }),
	}),
	parametros: z.array(WhatsappTemplateBodyParameterSchema, {
		error: zodTypeError({ invalidType: "Tipo inválido para parâmetros do corpo." }),
	}),
});

export const WhatsappTemplateFooterSchema = z.object({
	conteudo: z.string({
		error: zodTypeError({ required: "Conteúdo do rodapé não informado.", invalidType: "Tipo inválido para conteúdo do rodapé." }),
	}),
});

export const WhatsappTemplateButtonSchema = z.object({
	tipo: z.enum(["quick_reply", "url", "phone_number"], {
		error: zodTypeError({ required: "Tipo de botão não informado.", invalidType: "Tipo inválido para botão." }),
	}),
	texto: z.string({
		error: zodTypeError({ required: "Texto do botão não informado.", invalidType: "Tipo inválido para texto do botão." }),
	}),
	dados: z
		.object({
			url: z.string().optional().nullable(),
			telefone: z.string().optional().nullable(),
		})
		.optional()
		.nullable(),
});

export const WhatsappTemplateComponentsSchema = z.object({
	cabecalho: WhatsappTemplateHeaderSchema.optional().nullable(),
	corpo: WhatsappTemplateBodySchema,
	rodape: WhatsappTemplateFooterSchema.optional().nullable(),
	botoes: z
		.array(WhatsappTemplateButtonSchema, {
			error: zodTypeError({ invalidType: "Tipo inválido para botões." }),
		})
		.optional()
		.nullable(),
});

export const WhatsappTemplateSchema = z.object({
	nome: z
		.string({
			error: zodTypeError({ required: "Nome do template não informado.", invalidType: "Tipo inválido para nome do template." }),
		})
		.regex(/^[a-z0-9_]+$/, {
			message: "Nome do template deve conter apenas letras minúsculas, números e underscores.",
		})
		.max(512, { message: "Nome do template deve ter no máximo 512 caracteres." }),
	categoria: z.enum(["authentication", "marketing", "utility"], {
		error: zodTypeError({ required: "Categoria não informada.", invalidType: "Tipo inválido para categoria." }),
	}),
	idioma: z
		.string({
			error: zodTypeError({ required: "Idioma não informado.", invalidType: "Tipo inválido para idioma." }),
		})
		.default("pt_BR"),
	formatoParametros: z
		.enum(["named", "positional"], {
			error: zodTypeError({ invalidType: "Tipo inválido para formato de parâmetros." }),
		})
		.default("positional"),
	componentes: WhatsappTemplateComponentsSchema,
	status: z
		.enum(["RASCUNHO", "PENDENTE", "APROVADO", "REJEITADO", "PAUSADO", "DESABILITADO"], {
			error: zodTypeError({ invalidType: "Tipo inválido para status." }),
		})
		.default("RASCUNHO"),
	whatsappTemplateId: z
		.string({
			error: zodTypeError({ invalidType: "Tipo inválido para ID do template no WhatsApp." }),
		})
		.optional()
		.nullable(),
	qualidade: z
		.enum(["PENDENTE", "ALTA", "MEDIA", "BAIXA"], {
			error: zodTypeError({ invalidType: "Tipo inválido para qualidade." }),
		})
		.optional()
		.nullable(),
	motivoRejeicao: z
		.string({
			error: zodTypeError({ invalidType: "Tipo inválido para motivo de rejeição." }),
		})
		.optional()
		.nullable(),
	autor: AuthorSchema,
	dataInsercao: z
		.string({
			error: zodTypeError({ invalidType: "Tipo inválido para data de inserção." }),
		})
		.datetime({ message: "Formato inválido para data de inserção." }),
});

export type TWhatsappTemplate = z.infer<typeof WhatsappTemplateSchema>;
export type TWhatsappTemplateHeader = z.infer<typeof WhatsappTemplateHeaderSchema>;
export type TWhatsappTemplateBody = z.infer<typeof WhatsappTemplateBodySchema>;
export type TWhatsappTemplateFooter = z.infer<typeof WhatsappTemplateFooterSchema>;
export type TWhatsappTemplateButton = z.infer<typeof WhatsappTemplateButtonSchema>;
export type TWhatsappTemplateComponents = z.infer<typeof WhatsappTemplateComponentsSchema>;
export type TWhatsappTemplateBodyParameter = z.infer<typeof WhatsappTemplateBodyParameterSchema>;
