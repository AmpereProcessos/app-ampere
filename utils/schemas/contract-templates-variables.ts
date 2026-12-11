import z from "zod";
import { ConditionTypesEnumSchema } from "./enums";
import { zodTypeError } from "@/lib/zod-errors";

export const ContractTemplateVariableNativeSchema = z.object({
	titulo: z.string({
		error: zodTypeError({ required: "Título não informado", invalidType: "Tipo inválido para título" }),
	}),
	identificador: z.string({
		error: zodTypeError({ required: "Identificador não informado", invalidType: "Tipo inválido para identificador" }),
	}),
	descricao: z.string({
		error: zodTypeError({ required: "Descrição não informada", invalidType: "Tipo inválido para descrição" }),
	}),
	categoria: z.literal("NATIVA"),
});
export type TContractTemplateVariableNative = z.infer<typeof ContractTemplateVariableNativeSchema>;
const ContractTemplateVariableComputedCondition = z.object({
	tipo: ConditionTypesEnumSchema,
	variavelId: z.string({
		error: zodTypeError({ required: "Variável ID não informado", invalidType: "Tipo inválido para variável ID" }),
	}),
	igual: z
		.string({
			error: zodTypeError({ required: "Valor igual não informado", invalidType: "Tipo inválido para valor igual" }),
		})
		.optional()
		.nullable(),
	maiorQue: z
		.number({
			error: zodTypeError({ required: "Valor maior que não informado", invalidType: "Tipo inválido para valor maior que" }),
		})
		.optional()
		.nullable(),
	menorQue: z
		.number({
			error: zodTypeError({ required: "Valor menor que não informado", invalidType: "Tipo inválido para valor menor que" }),
		})
		.optional()
		.nullable(),
	intervaloMinimo: z
		.number({
			error: zodTypeError({ required: "Valor mínimo do intervalo não informado", invalidType: "Tipo inválido para valor mínimo do intervalo" }),
		})
		.optional()
		.nullable(),
	intervaloMaximo: z
		.number({
			error: zodTypeError({ required: "Valor máximo do intervalo não informado", invalidType: "Tipo inválido para valor máximo do intervalo" }),
		})
		.optional()
		.nullable(),
	incluiLista: z
		.array(
			z.string({
				error: zodTypeError({ required: "Lista de valores não informada", invalidType: "Tipo inválido para lista de valores" }),
			}),
		)
		.optional()
		.nullable(),
	valor: z.string({
		error: zodTypeError({ required: "Valor não informado", invalidType: "Tipo inválido para valor" }),
	}),
});
export type TContractTemplateVariableComputedCondition = z.infer<typeof ContractTemplateVariableComputedCondition>;
export const ContractTemplateVariableComputedSchema = z.object({
	titulo: z.string({
		error: zodTypeError({ required: "Título não informado", invalidType: "Tipo inválido para título" }),
	}),
	identificador: z.string({
		error: zodTypeError({ required: "Identificador não informado", invalidType: "Tipo inválido para identificador" }),
	}),
	descricao: z.string({
		error: zodTypeError({ required: "Descrição não informada", invalidType: "Tipo inválido para descrição" }),
	}),
	categoria: z.literal("COMPUTADA"),
	fallback: z.string({
		error: zodTypeError({ required: "Valor padrão não informado", invalidType: "Tipo inválido para valor padrão" }),
	}),
	condicionais: z.array(ContractTemplateVariableComputedCondition),
});
export type TContractTemplateVariableComputed = z.infer<typeof ContractTemplateVariableComputedSchema>;
export const ContractTemplateVariableSchema = z.discriminatedUnion("categoria", [
	ContractTemplateVariableNativeSchema,
	ContractTemplateVariableComputedSchema,
]);
export type TContractTemplateVariable = z.infer<typeof ContractTemplateVariableSchema>;
