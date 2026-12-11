import { z } from "zod";
import { AuthorSchema } from "../users";
import { zodTypeError } from "@/lib/zod-errors";

export const UtilsIdentifierSchema = z.enum(["EQUIPMENT", "CREDITOR"], {
	error: zodTypeError({ required: "Identificador não informado.", invalidType: "Tipo inválido para identificador." }),
});

const EquipmentSchema = z.object({
	identificador: z.literal("EQUIPMENT"),
	materialId: z
		.string({
			error: zodTypeError({ required: " ID do material não informado.", invalidType: "Tipo não válido para o ID do material." }),
		})
		.optional()
		.nullable(),
	categoria: z.union([z.literal("MÓDULO"), z.literal("INVERSOR")]),
	fabricante: z.string({
		error: zodTypeError({ required: "Fabricante do produto não informado.", invalidType: "Tipo não válido para o fabricante do produto." }),
	}),
	modelo: z.string({ error: zodTypeError({ required: "Modelo do produto não informado.", invalidType: "Tipo não válido para o modelo do produto." }) }),
	potencia: z
		.number({ error: zodTypeError({ required: "Potência do produto não informada.", invalidType: "Tipo não válido para a potência do produto." }) })
		.optional()
		.nullable(),
	garantia: z.number({ error: zodTypeError({ required: "Garantia do produto não informada.", invalidType: "Tipo não válido para a garantia do produto." }) }),
	autor: AuthorSchema,
	dataInsercao: z
		.string({ error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo não válido para a data de inserção." }) })
		.datetime({ message: "Formato inválido para data de inserção." }),
});
export type TEquipment = z.infer<typeof EquipmentSchema>;
export type TEquipmentDTO = TEquipment & { _id: string };

const CreditorSchema = z.object({
	identificador: z.literal("CREDITOR"),
	valor: z.string({ error: zodTypeError({ required: "Nome do credor não informado.", invalidType: "Tipo não válido para o nome do credor." }) }),
	autor: AuthorSchema,
	dataInsercao: z
		.string({ error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo não válido para a data de inserção." }) })
		.datetime({ message: "Formato inválido para data de inserção." }),
});

export const GeneralUtilSchema = z.union([EquipmentSchema, CreditorSchema]);

export type TCreditor = z.infer<typeof CreditorSchema>;
export type TCreditorDTO = TCreditor & { _id: string };

export type TUtil = TEquipment | TCreditor;
