import { z } from "zod";

import { ObjectId } from "mongodb";
import { zodTypeError } from "@/lib/zod-errors";

export const ModuleSchema = z.object({
	id: z.union([z.string(), z.number()]),
	fabricante: z.string(),
	modelo: z.string(),
	qtde: z.number(),
	potencia: z.number(),
	garantia: z.number(),
});
export type TModule = z.infer<typeof ModuleSchema>;
export const InverterSchema = z.object({
	id: z.union([z.string(), z.number()]),
	fabricante: z.string(),
	modelo: z.string(),
	qtde: z.number(),
	potenciaNominal: z.number(),
	garantia: z.number(),
});
export type TInverter = z.infer<typeof InverterSchema>;

const PricingItemSchema = z.object({
	margemLucro: z.number(),
	faturavel: z.boolean().optional().nullable(),
	imposto: z.number(),
	custo: z.number(),
	vendaProposto: z.number(),
	vendaFinal: z.number(),
});
export type TPricingItem = z.infer<typeof PricingItemSchema>;

export const GeneralSolarSystemProposeSchema = z.object({
	nome: z.string(),
	template: z.string(),
	projeto: z.object({
		nome: z.string(),
		id: z.string(),
	}),
	premissas: z.object({
		consumoEnergiaMensal: z.number(),
		fatorSimultaneidade: z.number(),
		distribuidora: z.string(),
		subgrupo: z.string().optional().nullable(),
		tarifaEnergia: z.number(),
		tarifaTUSD: z.number(),
		tensaoRede: z.string(),
		fase: z.string(),
		tipoEstrutura: z.string(),
		orientacao: z.string(),
		distancia: z.number(),
	}),
	kit: z.object({
		kitId: z.array(z.string()),
		tipo: z.union([z.literal("TRADICIONAL"), z.literal("PROMOCIONAL")]),
		nome: z.string(),
		topologia: z.string(),
		modulos: z.array(ModuleSchema),
		inversores: z.array(InverterSchema),
		fornecedor: z.string(),
		preco: z.number(),
	}),
	precificacao: z.record(z.string(), PricingItemSchema),
	linkArquivo: z.string().optional().nullable(),
	potenciaPico: z.number().optional().nullable(),
	valorProposta: z.number().optional().nullable(),
	autor: z.object({
		id: z.string(),
		nome: z.string(),
		avatar_url: z.string().optional().nullable(),
	}),
	dataInsercao: z.string().datetime(),
});
export const InsertSolarSystemProposeSchema = z.object({
	nome: z.string({ error: zodTypeError({ required: "Nome da proposta não fornecido.", invalidType: "Tipo não válido para o nome da proposta." }) }),
	template: z.string({
		error: zodTypeError({ required: "Template não fornecido.", invalidType: "Tipo não válido para template da proposta." }),
	}),
	projeto: z.object({
		nome: z.string({
			error: zodTypeError({ required: "Nome de referência do projeto não fornecido.", invalidType: "Tipo não válido para o nome de referência de projeto." }),
		}),
		id: z.string({
			error: zodTypeError({ required: "ID de referência do projeto não fornecido.", invalidType: "Tipo não válido para o ID de referência do projeto." }),
		}),
	}),
	premissas: z.object({
		consumoEnergiaMensal: z.number({
			error: zodTypeError({ required: "Premissa de consumo de energia não fornecido.", invalidType: "Tipo não válido para a premissa de consumo de energia." }),
		}),
		fatorSimultaneidade: z.number({
			error: zodTypeError({ required: "Premissa de fator de simultaneidade não fornecido.", invalidType: "Tipo não válido para a premissa de fator de simultaneidade." }),
		}),
		distribuidora: z.string({
			error: zodTypeError({ required: "Premissa de distribuidora de energia não fornecida.", invalidType: "Tipo não válido para a premissa de distribuidora de energia." }),
		}),
		subgrupo: z
			.string({
				error: zodTypeError({ required: "Premissa de subgrupo de tarifa não fornecida.", invalidType: "Tipo não válido para a premissa de subgrupo de tarifa." }),
			})
			.optional()
			.nullable(),
		tarifaEnergia: z.number({
			error: zodTypeError({ required: "Premissa de tarifa de energia não fornecida.", invalidType: "Tipo não válido para a premissa de tarifa de energia." }),
		}),
		tarifaTUSD: z.number({
			error: zodTypeError({ required: "Premissa de tarifa de fio B não fornecida.", invalidType: "Tipo não válido para a premissa de tarifa de fio B." }),
		}),
		tensaoRede: z.string({
			error: zodTypeError({ required: "Premissa de tensão de rede não fornecida.", invalidType: "Tipo não válido para a premissa de tensão de rede." }),
		}),
		fase: z.string({
			error: zodTypeError({ required: "Premissa de fase de distribuição não fornecida.", invalidType: "Tipo não válido para a premissa de fase de distribuição." }),
		}),
		tipoEstrutura: z.string({
			error: zodTypeError({ required: "Premissa de tipo de estrutura não fornecida.", invalidType: "Tipo não válido para a premissa de tipo de estrutura." }),
		}),
		orientacao: z.string({
			error: zodTypeError({ required: "Premissa de orientação não fornecida.", invalidType: "Tipo não válido para a premissa de orientação." }),
		}),
		distancia: z.number({
			error: zodTypeError({ required: "Premissa de distância não fornecida.", invalidType: "Tipo não válido para a premissa de distância." }),
		}),
	}),
	kit: z.object({
		kitId: z.array(z.string()).min(1, "Adicione ao menos um kit."),
		tipo: z.union([z.literal("TRADICIONAL"), z.literal("PROMOCIONAL")], { error: zodTypeError({ required: "Tipo do kit não fornecido." }) }),
		nome: z.string({ error: zodTypeError({ required: "Nome do kit não fornecido.", invalidType: "Tipo não válido para o nome do kit." }) }),
		topologia: z.string({ error: zodTypeError({ required: "Topologia do kit não fornecida.", invalidType: "Tipo não válido para a topologia do kit." }) }),
		modulos: z.array(ModuleSchema, {
			error: zodTypeError({ required: "Informações sobre os módulos não fornecidas.", invalidType: "Tipo não válido para informações de módulos." }),
		}),
		inversores: z.array(InverterSchema, {
			error: zodTypeError({ required: "Informações sobre os inversores não fornecida.", invalidType: "Tipo não válido para as informações dos inversores." }),
		}),
		fornecedor: z.string({ error: zodTypeError({ required: "Fornecedor não fornecido.", invalidType: "Tipo não válido para o fornecedor." }) }),
		preco: z.number({ error: zodTypeError({ required: "Preço do kit não fornecido.", invalidType: "Tipo não válido para o preço do kit." }) }),
	}),
	precificacao: z.record(z.string(), PricingItemSchema),
	linkArquivo: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o link do arquivo." }) }).optional().nullable(),
	potenciaPico: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para a potência pico." }) }).optional().nullable(),
	valorProposta: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para o valor da proposta." }) }).optional().nullable(),
	autor: z.object({
		id: z.string({
			error: zodTypeError({ required: "ID de referência do autor não fornecido.", invalidType: "Tipo não válido para o ID de referência do autor." }),
		}),
		nome: z.string({ error: zodTypeError({ required: "Nome do autor não fornecido.", invalidType: "Tipo n]ao válido para o nome do autor." }) }),
		avatar_url: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o avatar o autor." }) }).optional().nullable(),
	}),
	dataInsercao: z.string().datetime(),
});
export const SolarSystemProposeEntitySchema = z.object({
	_id: z.instanceof(ObjectId),
	nome: z.string(),
	template: z.string(),
	projeto: z.object({
		nome: z.string(),
		id: z.string(),
	}),
	premissas: z.object({
		consumoEnergiaMensal: z.number(),
		fatorSimultaneidade: z.number(),
		distribuidora: z.string(),
		subgrupo: z.string().optional().nullable(),
		tarifaEnergia: z.number(),
		tarifaTUSD: z.number(),
		tensaoRede: z.string(),
		fase: z.string(),
		tipoEstrutura: z.string(),
		orientacao: z.string(),
		distancia: z.number(),
	}),
	kit: z.object({
		kitId: z.array(z.string()),
		tipo: z.union([z.literal("TRADICIONAL"), z.literal("PROMOCIONAL")]),
		nome: z.string(),
		topologia: z.string(),
		modulos: z.array(ModuleSchema),
		inversores: z.array(InverterSchema),
		fornecedor: z.string(),
		preco: z.number(),
	}),
	precificacao: z.record(z.string(), PricingItemSchema),
	linkArquivo: z.string().optional().nullable(),
	potenciaPico: z.number().optional().nullable(),
	valorProposta: z.number().optional().nullable(),
	autor: z.object({
		id: z.string(),
		nome: z.string(),
		avatar_url: z.string().optional().nullable(),
	}),
	dataInsercao: z.string().datetime(),
});
export type TSolarSystemPropose = z.infer<typeof GeneralSolarSystemProposeSchema>;

export type TSolarSystemProposeEntity = z.infer<typeof SolarSystemProposeEntitySchema>;

export type TSolarSystemProposeDTO = TSolarSystemProposeEntity & { _id: string };
