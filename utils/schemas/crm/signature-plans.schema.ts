import { z } from "zod";
import { AuthorSchema } from "./user.schema";
import { ProductItemSchema, ServiceItemSchema } from "./kits.schema";
import { PricingMethodologyReferenceSchema, TPricingMethodDTO } from "./pricing-method.schema";
import { zodTypeError } from "@/lib/zod-errors";

export const PlanDescriptiveItemSchema = z.object(
	{
		descricao: z.string({
			error: zodTypeError({ required: "Item do descritivo não informado.", invalidType: "Tipo não válido para o item do descritivo do plano." }),
		}),
	},
	{
		error: zodTypeError({ required: "Informações do descritivo do plano não informadas.", invalidType: "Tipo não válido para as informações do item de descritivo do plano." }),
	},
);

export const PlanIntervalSchema = z.object({
	tipo: z.union([z.literal("DIÁRIO"), z.literal("SEMANAL"), z.literal("MENSAL"), z.literal("SEMESTRAL"), z.literal("ANUAL")]),
	espacamento: z.number().default(1),
});
const GeneralSignaturePlanSchema = z.object({
	ativo: z.boolean({
		error: zodTypeError({ required: "Status de ativação do plano não informado.", invalidType: "Tipo não válido para o status de ativação do plano." }),
	}),
	nome: z.string().describe("Nome do item de plano comercial."),
	idParceiro: z
		.string({ error: zodTypeError({ required: "ID de referência do parceiro não informado.", invalidType: "ID de referência do parceiro não informado." }) })
		.optional()
		.nullable(),
	idMetodologiaPrecificacao: PricingMethodologyReferenceSchema,
	descricao: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para a descrição do plano." }) }).describe("Descrição do plano não informada."),
	intervalo: PlanIntervalSchema,
	descritivo: z.array(PlanDescriptiveItemSchema, {
		error: zodTypeError({ required: "Lista do descritivo do plano não informada.", invalidType: "Tipo não válido para a lista do descritivo do plano." }),
	}),
	produtos: z.array(ProductItemSchema),
	servicos: z.array(ServiceItemSchema),
	preco: z.number({ error: zodTypeError({ required: "Valor fixo do plano não informado.", invalidType: "Tipo não válido para o valor fixo do plano." }) }),
	autor: AuthorSchema,
	dataInsercao: z
		.string({ error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo não válido para a data de inserção." }) })
		.datetime({ message: "Formato inválido para data de inserção." }),
});

export const InsertSignaturePlanSchema = z.object({
	ativo: z.boolean({
		error: zodTypeError({ required: "Status de ativação do plano não informado.", invalidType: "Tipo não válido para o status de ativação do plano." }),
	}),
	nome: z.string().describe("Nome do item de plano comercial."),
	idParceiro: z
		.string({ error: zodTypeError({ required: "ID de referência do parceiro não informado.", invalidType: "ID de referência do parceiro não informado." }) })
		.optional()
		.nullable(),
	idMetodologiaPrecificacao: PricingMethodologyReferenceSchema,
	descricao: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para a descrição do plano." }) }).describe("Descrição do plano não informada."),
	intervalo: PlanIntervalSchema,
	descritivo: z.array(PlanDescriptiveItemSchema, {
		error: zodTypeError({ required: "Lista do descritivo do plano não informada.", invalidType: "Tipo não válido para a lista do descritivo do plano." }),
	}),
	produtos: z.array(ProductItemSchema),
	servicos: z.array(ServiceItemSchema),
	preco: z.number({ error: zodTypeError({ required: "Valor fixo do plano não informado.", invalidType: "Tipo não válido para o valor fixo do plano." }) }),
	autor: AuthorSchema,
	dataInsercao: z
		.string({ error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo não válido para a data de inserção." }) })
		.datetime({ message: "Formato inválido para data de inserção." }),
});

export type TSignaturePlan = z.infer<typeof GeneralSignaturePlanSchema>;
export type TSignaturePlanWithPricingMethod = TSignaturePlan & { metodologia: TPricingMethodDTO };

export type TSignaturePlanDTO = TSignaturePlan & { _id: string };
export type TSignaturePlanDTOWithPricingMethod = TSignaturePlanDTO & { metodologia: TPricingMethodDTO };
