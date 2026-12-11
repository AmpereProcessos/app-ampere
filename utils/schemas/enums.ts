import z from "zod";
import { zodTypeError } from "@/lib/zod-errors";

export const ConditionTypesEnumSchema = z.enum(
	["IGUAL_TEXTO", "IGUAL_NÚMERICO", "MAIOR_QUE_NÚMERICO", "MENOR_QUE_NÚMERICO", "INTERVALO_NÚMERICO", "INCLUI_LISTA"],
	{
		error: zodTypeError({ required: "Tipo de condicional não informado.", invalidType: "Tipo não válido para tipo de condicional." }),
	},
);
export type TConditionTypesEnum = z.infer<typeof ConditionTypesEnumSchema>;
