import { z } from "zod";
import { zodTypeError } from "@/lib/zod-errors";

const StagesInformationSchema = z.record(
	z.string(),
	z.object({
		entrada: z
			.string({ error: zodTypeError({ required: "Data de entrada no estágio não informada.", invalidType: "Tipo não válido para data de entrada no estágio." }) })
			.optional()
			.nullable(),
		saida: z
			.string({ error: zodTypeError({ required: "Data de saída no estágio não informada.", invalidType: "Tipo não válido para data de saída no estágio." }) })
			.optional()
			.nullable(),
	}),
);

export const GeneralFunnelReferenceSchema = z.object({
	idParceiro: z.string({
		error: zodTypeError({ required: "Referência ao parceiro não informada.", invalidType: "Tipo não válido para referência ao parceiro." }),
	}),
	idOportunidade: z.string({
		error: zodTypeError({ required: "Referência a oportunidade não informada.", invalidType: "Tipo não válido para referência a oportunidade." }),
	}),
	idFunil: z.string({
		error: zodTypeError({ required: "Referência a funil não informada.", invalidType: "Tipo não válido para referência a funil." }),
	}),
	idEstagioFunil: z.union([z.string(), z.number()], {
		error: zodTypeError({ required: "Referência a estagio do funil não informada.", invalidType: "Tipo não válido para referência a estagio do funil." }),
	}),
	estagios: StagesInformationSchema,
	dataInsercao: z
		.string({
			error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo não válido para data de inserção." }),
		})
		.datetime({ message: "Formato de date inválido." }),
});

export const InsertFunnelReferenceSchema = z.object({
	idParceiro: z.string({
		error: zodTypeError({ required: "Referência ao parceiro não informada.", invalidType: "Tipo não válido para referência ao parceiro." }),
	}),
	idOportunidade: z.string({
		error: zodTypeError({ required: "Referência a oportunidade não informada.", invalidType: "Tipo não válido para referência a oportunidade." }),
	}),
	idFunil: z
		.string({
			error: zodTypeError({ required: "Referência a funil não informada.", invalidType: "Tipo não válido para referência a funil." }),
		})
		.min(15, "Funil inválido."),
	idEstagioFunil: z.union([z.string(), z.number()], {
		error: zodTypeError({ required: "Referência a estagio do funil não informada.", invalidType: "Tipo não válido para referência a estagio do funil." }),
	}),
	estagios: StagesInformationSchema,
	dataInsercao: z
		.string({ error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo não válido para data de inserção." }) })
		.datetime({ message: "Formato de date inválido." }),
});

const FunnelReferenceEntitySchema = z.object({
	_id: z.string(),
	idParceiro: z.string(),
	idOportunidade: z.string(),
	idFunil: z.string(),
	idEstagioFunil: z.union([z.string(), z.number()]),
	estagios: StagesInformationSchema,
	dataInsercao: z.string().datetime(),
});

export type TFunnelReference = z.infer<typeof GeneralFunnelReferenceSchema>;
export type TFunnelReferenceDTO = TFunnelReference & { _id: string };
export type TFunnelReferenceEntity = z.infer<typeof FunnelReferenceEntitySchema>;
