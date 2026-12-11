import z from "zod";
import { zodTypeError } from "@/lib/zod-errors";

export const OpportunityInteractionTypesEnum = z.enum(["MENSAGEM", "EMAIL", "REUNIÃO", "VISITA", "ORÇAMENTOS/PROPOSTAS"], {
	error: zodTypeError({ required: "Tipo de interação não informado.", invalidType: "Tipo não válido para o tipo de interação." }),
});
export type TOpportunityInteractionTypeEnum = z.infer<typeof OpportunityInteractionTypesEnum>;
export const GeneralOpportunityInteraction = z.object({
	oportunidade: z.object({
		id: z.string({ error: zodTypeError({ required: "ID da oportunidade não vinculado.", invalidType: "Tipo não válido para o ID da oportunidade." }) }),
		nome: z.string({ error: zodTypeError({ required: "Nome da oportunidade não vinculado.", invalidType: "Tipo não válido para o nome da oportunidade." }) }),
		identificador: z.string({
			error: zodTypeError({ required: "Identificador da oportunidade não vinculado.", invalidType: "Tipo não válido para o identificador da oportunidade." }),
		}),
	}),
	idParceiro: z.string({
		error: zodTypeError({ required: "Referência a parceiro não informado.", invalidType: "Tipo não válido para a referência de parceiro." }),
	}),
	tipoInteracao: OpportunityInteractionTypesEnum,
	idProposta: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para a referência a proposta." }),
		})
		.optional()
		.nullable(),
	categoria: z.literal("INTERAÇÃO", {
		error: zodTypeError({ required: "Categoria não informada.", invalidType: "Tipo não válido para a categoria da interação." }),
	}),
	conteudo: z.string({
		error: zodTypeError({ required: "Conteúdo não informado.", invalidType: "Tipo não válido para o conteúdo." }),
	}),
	autor: z.object({
		id: z.string({
			error: zodTypeError({ required: "ID do criador da interação não informado.", invalidType: "Tipo não válido para id do criador da interação." }),
		}),
		nome: z.string({
			error: zodTypeError({ required: "Nome do criador da interação não informado.", invalidType: "Tipo não válido para nome do criador da interação." }),
		}),
		avatar_url: z.string().optional().nullable(),
	}),
	dataInsercao: z
		.string({
			error: zodTypeError({ required: "Data de inserção não informado.", invalidType: "Tipo não válido para a data de inserção." }),
		})
		.datetime({ message: "Tipo não válido para a data de inserção." }),
});
export type TOpportunityInteraction = z.infer<typeof GeneralOpportunityInteraction>;
const GeneralOpportunityAnnotation = z.object({
	oportunidade: z.object({
		id: z.string({ error: zodTypeError({ required: "ID da oportunidade não vinculado.", invalidType: "Tipo não válido para o ID da oportunidade." }) }),
		nome: z.string({ error: zodTypeError({ required: "Nome da oportunidade não vinculado.", invalidType: "Tipo não válido para o nome da oportunidade." }) }),
		identificador: z.string({
			error: zodTypeError({ required: "Identificador da oportunidade não vinculado.", invalidType: "Tipo não válido para o identificador da oportunidade." }),
		}),
	}),
	idParceiro: z.string({
		error: zodTypeError({ required: "Referência a parceiro não informado.", invalidType: "Tipo não válido para a referência de parceiro." }),
	}),
	categoria: z.literal("ANOTAÇÃO", {
		error: zodTypeError({ required: "Categoria da anotação não vinculado.", invalidType: "Tipo não válido para o categoria da anotação." }),
	}),
	conteudo: z.string({
		error: zodTypeError({ required: "Conteúdo não informada.", invalidType: "Tipo não válido para o conteúdo." }),
	}),
	autor: z.object({
		id: z.string({
			error: zodTypeError({ required: "ID do criador da anotação não informado.", invalidType: "Tipo não válido para id do criador da anotação." }),
		}),
		nome: z.string({
			error: zodTypeError({ required: "Nome do criador da anotação não informado.", invalidType: "Tipo não válido para nome do criador da anotação." }),
		}),
		avatar_url: z.string().optional().nullable(),
	}),
	dataInsercao: z
		.string({
			error: zodTypeError({ required: "Data de inserção não informado.", invalidType: "Tipo não válido para a data de inserção." }),
		})
		.datetime({ message: "Tipo não válido para a data de inserção." }),
});

export type TOpportunityAnnotation = z.infer<typeof GeneralOpportunityAnnotation>;

const GeneralOpportunityHistorySchema = z.discriminatedUnion("categoria", [GeneralOpportunityInteraction, GeneralOpportunityAnnotation]);

export const InsertOpportunityHistorySchema = GeneralOpportunityHistorySchema; // z.union([GeneralOpportunityActivity, GeneralOpportunityAnnotation])
export const UpdateOpportunityHistorySchema = z.discriminatedUnion("categoria", [GeneralOpportunityInteraction, GeneralOpportunityAnnotation]); // z.union([GeneralOpportunityActivity.partial(), GeneralOpportunityAnnotation.partial()])

export type TOpportunityHistory = z.infer<typeof GeneralOpportunityHistorySchema>;

export type TOpportunityHistoryEntity = TOpportunityHistory & { _id: string };

export type TOpportunityHistoryDTO = TOpportunityHistory & { _id: string };
