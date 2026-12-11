import { z } from "zod";
import { AuthorSchema } from "./users";
import { zodTypeError } from "@/lib/zod-errors";

// Schema for annotation changes
const AnotacaoAlteracaoSchema = z.object({
	antes: z.string().optional(),
	data: z.string({
		error: zodTypeError({ required: "Data não informada", invalidType: "Tipo não válido para data" }),
	}),
	depois: z.string({
		error: zodTypeError({ required: "Valor posterior não informado", invalidType: "Tipo não válido para valor posterior" }),
	}),
	usuario: z.string({
		error: zodTypeError({ required: "Usuário não informado", invalidType: "Tipo não válido para usuário" }),
	}),
});

// Schema for status changes
const StatusAlteracaoSchema = z.object({
	antes: z.string({
		error: zodTypeError({ required: "Status anterior não informado", invalidType: "Tipo não válido para status anterior" }),
	}),
	data: z.string({
		error: zodTypeError({ required: "Data não informada", invalidType: "Tipo não válido para data" }),
	}),
	depois: z.string({
		error: zodTypeError({ required: "Status posterior não informado", invalidType: "Tipo não válido para status posterior" }),
	}),
	usuario: z.string({
		error: zodTypeError({ required: "Usuário não informado", invalidType: "Tipo não válido para usuário" }),
	}),
});

// Schema for last changes
const UltAlteracoesSchema = z.object({
	anotAlteracoes: AnotacaoAlteracaoSchema,
	statusAlteracoes: StatusAlteracaoSchema,
});

// Main support call schema
export const SupportCallSchema = z.object({
	abertura: z.string({
		error: zodTypeError({ required: "Data de abertura não informada", invalidType: "Tipo não válido para data de abertura" }),
	}),
	anotacoes: z.string().optional(),
	cidade: z.string().optional(),
	demanda: z.string().optional(),
	descricaoProblema: z.string().optional(),
	equipamento: z.string().optional(),
	equipeResp: z.string().optional(),
	fechamento: z.string().optional(),
	feedbackValor: z.number().nullable().optional(),
	idPai: z.string().nullable().optional(),
	linkMonitoramento: z.string().optional(),
	nomeCliente: z.string().optional(),
	nomeUsina: z.string().optional(),
	oemConcluido: z.boolean().nullable().optional(),
	osGerada: z.boolean().optional(),
	plano: z.string().nullable().optional(),
	responsavel: z.string({
		error: zodTypeError({ required: "Responsável não informado", invalidType: "Tipo não válido para responsável" }),
	}),
	statusChamado: z.string({
		error: zodTypeError({ required: "Status do chamado não informado", invalidType: "Tipo não válido para status do chamado" }),
	}),
	statusGarantia: z.string().optional(),
	tipoChamado: z.string({
		error: zodTypeError({ required: "Tipo do chamado não informado", invalidType: "Tipo não válido para tipo do chamado" }),
	}),
	responsavelUsuario: AuthorSchema.optional().nullable(),
	ultAlteracoes: UltAlteracoesSchema.optional(),
	ultAtualizacaoCliente: z.string().optional(),
});

// Type inference
export type TSupportCall = z.infer<typeof SupportCallSchema>;
