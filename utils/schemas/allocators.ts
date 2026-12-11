import { z } from "zod";
import { zodTypeError } from "@/lib/zod-errors";

export const AllocatorSchema = z.object({
	nome: z.string({
		error: zodTypeError({ required: "Nome do alocador não fornecido", invalidType: "Tipo não válido para nome do alocador" }),
	}),
	descricao: z.string({
		error: zodTypeError({ required: "Descrição do alocador não fornecida", invalidType: "Tipo não válido para descrição do alocador" }),
	}),
	localizacao: z.object({
		cep: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para cep do alocador" }) }).optional().nullable(),
		uf: z.string({ error: zodTypeError({ required: "UF do alocador não fornecida", invalidType: "Tipo não válido para uf do alocador" }) }),
		cidade: z.string({ error: zodTypeError({ required: "Cidade do alocador não fornecida", invalidType: "Tipo não válido para cidade do alocador" }) }),
		bairro: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para bairro do alocador" }) }).optional().nullable(),
		endereco: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para endereço do alocador" }) }).optional().nullable(),
		numeroOuIdentificador: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para número ou identificador do alocador" }) }).optional().nullable(),
		complemento: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para complemento do alocador" }) }).optional().nullable(),
		latitude: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para latitude do alocador" }) }).optional().nullable(),
		longitude: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para longitude do alocador" }) }).optional().nullable(),
	}),
	dataInsercao: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para data de inserção do alocador" }) }),
});

export type TAllocator = z.infer<typeof AllocatorSchema>;
export type TAllocatorDTO = TAllocator & { _id: string };
