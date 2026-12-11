import z from "zod";
import { PricingMethodologyReferenceSchema, TPricingMethodDTO } from "./pricing-method.schema";
import { zodTypeError } from "@/lib/zod-errors";

export const ModuleSchema = z.object({
	id: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para ID do módulo." }) }).optional().nullable(),
	fabricante: z.string({ error: zodTypeError({ required: "Fabricante do módulo não informado.", invalidType: "Tipo não válido para o fabricante do módulo." }) }),
	modelo: z.string({ error: zodTypeError({ required: "Modelo do módulo não informado.", invalidType: "Tipo não válido para o modelo do módulo." }) }),
	qtde: z.number({ error: zodTypeError({ required: "Quantidade do módulo não informada.", invalidType: "Tipo não válido para a quantidade do módulo." }) }),
	potencia: z.number({ error: zodTypeError({ required: "Potência do módulo não informada.", invalidType: "Tipo não válido para a potência do módulo." }) }),
	garantia: z.number({ error: zodTypeError({ required: "Garantia do módulo não informado.", invalidType: "Tipo não válido para a garantia do módulo." }) }),
});
export type TModule = z.infer<typeof ModuleSchema>;

export const InverterSchema = z.object({
	id: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para ID do módulo." }) }).optional().nullable(),
	fabricante: z.string({
		error: zodTypeError({ required: "Fabricante do inversor não informado.", invalidType: "Tipo não válido para o fabricante do inversor." }),
	}),
	modelo: z.string({ error: zodTypeError({ required: "Modelo do inversor não informado.", invalidType: "Tipo não válido para o modelo do inversor." }) }),
	qtde: z.number({ error: zodTypeError({ required: "Quantidade do inversor não informada.", invalidType: "Tipo não válido para a quantidade do inversor." }) }),
	potencia: z.number({ error: zodTypeError({ required: "Potência do inversor não informada.", invalidType: "Tipo não válido para a potência do inversor." }) }),
	garantia: z.number({ error: zodTypeError({ required: "Garantia do inversor não informado.", invalidType: "Tipo não válido para a garantia do inversor." }) }),
});
export type TInverter = z.infer<typeof InverterSchema>;

export const ProductOriginEnum = z.enum(["VENDA", "EXISTENTE"]);
export type TProductOrigin = z.infer<typeof ProductOriginEnum>;

export const ProductItemSchema = z.object({
	id: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para ID do módulo." }) }).optional().nullable(),
	categoria: z.union([
		z.literal("MÓDULO"),
		z.literal("INVERSOR"),
		z.literal("INSUMO"),
		z.literal("ESTRUTURA"),
		z.literal("PADRÃO"),
		z.literal("OUTROS"),
	]),
	fabricante: z.string({
		error: zodTypeError({ required: "Fabricante do produto não informado.", invalidType: "Tipo não válido para o fabricante do produto." }),
	}),
	modelo: z.string({ error: zodTypeError({ required: "Modelo do produto não informado.", invalidType: "Tipo não válido para o modelo do produto." }) }),
	qtde: z.number({ error: zodTypeError({ required: "Quantidade do produto não informada.", invalidType: "Tipo não válido para a quantidade do produto." }) }),
	potencia: z
		.number({ error: zodTypeError({ required: "Potência do produto não informada.", invalidType: "Tipo não válido para a potência do produto." }) })
		.optional()
		.nullable(),
	garantia: z.number({ error: zodTypeError({ required: "Garantia do produto não informada.", invalidType: "Tipo não válido para a garantia do produto." }) }),
	valor: z
		.number({ error: zodTypeError({ required: "Valor do produto não informado.", invalidType: "Tipo não válido para o valor do produto." }) })
		.optional()
		.nullable(),
	origem: ProductOriginEnum.optional().nullable(),
});
export type TProductItem = z.infer<typeof ProductItemSchema>;

export const isExistingProduct = (p: Pick<TProductItem, "origem">) => p.origem === "EXISTENTE";
export const getSoldProducts = <T extends Pick<TProductItem, "origem">>(ps: T[]) => ps.filter((p) => !isExistingProduct(p));
export const getExistingProducts = <T extends Pick<TProductItem, "origem">>(ps: T[]) => ps.filter(isExistingProduct);

export const ServiceItemSchema = z.object({
	id: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para ID do módulo." }) }).optional().nullable(),
	descricao: z.string({ error: zodTypeError({ required: "Descrição do serviço não informada.", invalidType: "Tipo não válido para a descrição do serviço." }) }),
	observacoes: z.string({ error: zodTypeError({ required: "Observações do serviço não informadas.", invalidType: "Tipo não válido para observações " }) }),
	garantia: z.number({ error: zodTypeError({ required: "Garantia do serviço não fornecida.", invalidType: "Tipo não válido para garantia do serviço." }) }),
	valor: z
		.number({ error: zodTypeError({ required: "Valor do serviço não informado.", invalidType: "Tipo não válido para o valor do serviço." }) })
		.optional()
		.nullable(),
});

export type TServiceItem = z.infer<typeof ServiceItemSchema>;
const GeneralNewKitSchema = z.object({
	nome: z.string(),
	idParceiro: z.string().optional().nullable(),
	idMetodologiaPrecificacao: PricingMethodologyReferenceSchema,
	ativo: z.boolean(),
	topologia: z.union([z.literal("MICRO-INVERSOR"), z.literal("INVERSOR")]),
	potenciaPico: z.number(),
	preco: z.number(),
	estruturasCompativeis: z.array(z.string()),
	produtos: z.array(ProductItemSchema),
	servicos: z.array(ServiceItemSchema),
	dataValidade: z.string().datetime().optional().nullable(),
	autor: z.object({
		id: z.string(),
		nome: z.string(),
		avatar_url: z.string().optional().nullable(),
	}),
	dataInsercao: z.string().datetime(),
});
export const InsertNewKitSchema = z.object({
	nome: z
		.string({ error: zodTypeError({ required: "Nome do kit não informado.", invalidType: "Tipo não válido para o nome do kit." }) })
		.min(3, "É necessário que o nome do kit tenha ao menos 3 letras."),
	idParceiro: z
		.string({ error: zodTypeError({ required: "ID do parceiro não informado.", invalidType: "Tipo não válido para o ID do parceiro." }) })
		.optional()
		.nullable(),
	idMetodologiaPrecificacao: PricingMethodologyReferenceSchema,
	ativo: z.boolean({
		error: zodTypeError({ required: "Status de ativação do kit não informado.", invalidType: "Tipo não válido para o status de ativação do kit." }),
	}),
	topologia: z.union([z.literal("MICRO-INVERSOR"), z.literal("INVERSOR")], {
		error: zodTypeError({ required: "Topologia do kit não informada.", invalidType: "Tipo não válido para a topologia do kit." }),
	}),
	potenciaPico: z.number({
		error: zodTypeError({ required: "Potência pico do kit não informada.", invalidType: "Tipo não válido para a potência pico do kit." }),
	}),
	preco: z
		.number({ error: zodTypeError({ required: "Preço do kit não informado.", invalidType: "Tipo não válido para o preço do kit." }) })
		.min(0, "É necessário que o preço do kit seja maior do 0."),
	estruturasCompativeis: z.array(z.string(), {
		error: zodTypeError({ required: "Estruturas compatíveis com o kit não informadas.", invalidType: "Tipo não válido para as estruturas compatíveis com o kit." }),
	}),
	produtos: z.array(ProductItemSchema),
	servicos: z.array(ServiceItemSchema),
	dataValidade: z.string().datetime({ message: "Formato inválido para a data de validade do kit." }).optional().nullable(),
	autor: z.object({
		id: z.string({ error: zodTypeError({ required: "ID do autor não informado.", invalidType: "Tipo não válido para ID do autor." }) }),
		nome: z.string({ error: zodTypeError({ required: "Nome do autor não informado.", invalidType: "Tipo não válido para o nome do autor." }) }),
		avatar_url: z.string().optional().nullable(),
	}),
	dataInsercao: z.string().datetime(),
});
export const KitDTOSchema = z.object({
	_id: z.string(),
	nome: z
		.string({ error: zodTypeError({ required: "Nome do kit não informado.", invalidType: "Tipo não válido para o nome do kit." }) })
		.min(3, "É necessário que o nome do kit tenha ao menos 3 letras."),
	idParceiro: z
		.string({ error: zodTypeError({ required: "ID do parceiro não informado.", invalidType: "Tipo não válido para o ID do parceiro." }) })
		.optional()
		.nullable(),
	idMetodologiaPrecificacao: PricingMethodologyReferenceSchema,
	ativo: z.boolean({
		error: zodTypeError({ required: "Status de ativação do kit não informado.", invalidType: "Tipo não válido para o status de ativação do kit." }),
	}),
	topologia: z.union([z.literal("MICRO-INVERSOR"), z.literal("INVERSOR")], {
		error: zodTypeError({ required: "Topologia do kit não informada.", invalidType: "Tipo não válido para a topologia do kit." }),
	}),
	potenciaPico: z.number({
		error: zodTypeError({ required: "Potência pico do kit não informada.", invalidType: "Tipo não válido para a potência pico do kit." }),
	}),
	preco: z
		.number({ error: zodTypeError({ required: "Preço do kit não informado.", invalidType: "Tipo não válido para o preço do kit." }) })
		.min(0, "É necessário que o preço do kit seja maior do 0."),
	estruturasCompativeis: z.array(z.string(), {
		error: zodTypeError({ required: "Estruturas compatíveis com o kit não informadas.", invalidType: "Tipo não válido para as estruturas compatíveis com o kit." }),
	}),
	produtos: z.array(ProductItemSchema),
	servicos: z.array(ServiceItemSchema),
	dataValidade: z.string().datetime({ message: "Formato inválido para a data de validade do kit." }).optional().nullable(),
	autor: z.object({
		id: z.string({ error: zodTypeError({ required: "ID do autor não informado.", invalidType: "Tipo não válido para ID do autor." }) }),
		nome: z.string({ error: zodTypeError({ required: "Nome do autor não informado.", invalidType: "Tipo não válido para o nome do autor." }) }),
		avatar_url: z.string().optional().nullable(),
	}),
	dataInsercao: z.string().datetime(),
});

export type TKit = z.infer<typeof GeneralNewKitSchema>;

export type TKitDTO = TKit & { _id: string };

export type TKitDTOWithPricingMethod = TKitDTO & { metodologia: TPricingMethodDTO };

export const KitsBulkOperationItemSchema = z.object({
	ID: z
		.string({ error: zodTypeError({ required: "ID de referência do kit não informado.", invalidType: "Tipo não válido para o ID de referência do kit." }) })
		.optional()
		.nullable(),
	ATIVO: z.union([z.literal("SIM"), z.literal("NÃO")], {
		error: zodTypeError({ required: "Status de ativação não informado.", invalidType: "Tipo não válido para o status de ativação do kit." }),
	}),
	NOME: z.string({ error: zodTypeError({ required: "Nome do kit não informado.", invalidType: "Tipo não válido para o nome do kit." }) }),
	TOPOLOGIA: z.union([z.literal("MICRO-INVERSOR"), z.literal("INVERSOR")], {
		error: zodTypeError({ required: "Topologia não informada.", invalidType: "Tipo não válido para a topologia do kit." }),
	}),
	PREÇO: z.number({ error: zodTypeError({ required: "Preço do kit não informado.", invalidType: "Tipo não válido para o preço do kit." }) }),
	"METODOLOGIA DE PRECIFICAÇÃO": z.string({
		error: zodTypeError({ required: "Metodologia de precificação do kit não informada..", invalidType: "Tipo não válido para a metodologia de precificação do kit." }),
	}),
	"DATA DE VALIDADE": z
		.union([z.string(), z.number()], {
			error: zodTypeError({ required: "Data de validade do kit não informada.", invalidType: "Tipo não válido para a data de validade do kit." }),
		})
		.optional()
		.nullable(),
	"TIPO DE ESTRUTURA": z.string({
		error: zodTypeError({ required: "Tipo de estrutura do kit não informada.", invalidType: "Tipo não válido para o tipo de estrutura do kit." }),
	}),
	"CATEGORIA PRODUTO 1": z.union(
		[z.literal("MÓDULO"), z.literal("INVERSOR"), z.literal("INSUMO"), z.literal("ESTRUTURA"), z.literal("PADRÃO"), z.literal("OUTROS")],
		{ error: zodTypeError({ required: "Categoria do produto 1 não informada.", invalidType: "Tipo não válido para a categoria do produto 1." }) },
	),
	"FABRICANTE PRODUTO 1": z.string({
		error: zodTypeError({ required: "Fabricante do produto 1 não informado.", invalidType: "Tipo não válido para o fabricante do produto 1." }),
	}),
	"MODELO PRODUTO 1": z.string({
		error: zodTypeError({ required: "Modelo do produto 1 não informado.", invalidType: "Tipo não válido para o modelo do produto 1." }),
	}),
	"POTÊNCIA PRODUTO 1": z
		.number({
			error: zodTypeError({ required: "Potência do produto 1 não informado.", invalidType: "Tipo não válido para a potência do produto 1." }),
		})
		.optional()
		.nullable(),
	"QUANTIDADE PRODUTO 1": z.number({
		error: zodTypeError({ required: "Quantidade do produto 1 não informado.", invalidType: "Tipo não válido para a quantidade do produto 1." }),
	}),
	"GARANTIA PRODUTO 1": z.number({
		error: zodTypeError({ required: "Garantia do produto 1 não informado.", invalidType: "Tipo não válido para a garantia do produto 1." }),
	}),
	"CATEGORIA PRODUTO 2": z
		.union([z.literal("MÓDULO"), z.literal("INVERSOR"), z.literal("INSUMO"), z.literal("ESTRUTURA"), z.literal("PADRÃO"), z.literal("OUTROS")], {
			error: zodTypeError({ required: "Categoria do produto 2 não informada.", invalidType: "Tipo não válido para a categoria do produto 2." }),
		})
		.optional()
		.nullable(),
	"FABRICANTE PRODUTO 2": z
		.string({
			error: zodTypeError({ required: "Fabricante do produto 2 não informado.", invalidType: "Tipo não válido para o fabricante do produto 2." }),
		})
		.optional()
		.nullable(),
	"MODELO PRODUTO 2": z
		.string({
			error: zodTypeError({ required: "Modelo do produto 2 não informado.", invalidType: "Tipo não válido para o modelo do produto 2." }),
		})
		.optional()
		.nullable(),
	"POTÊNCIA PRODUTO 2": z
		.number({
			error: zodTypeError({ required: "Potência do produto 2 não informado.", invalidType: "Tipo não válido para a potência do produto 2." }),
		})
		.optional()
		.nullable(),
	"QUANTIDADE PRODUTO 2": z
		.number({
			error: zodTypeError({ required: "Quantidade do produto 2 não informado.", invalidType: "Tipo não válido para a quantidade do produto 2." }),
		})
		.optional()
		.nullable(),
	"GARANTIA PRODUTO 2": z
		.number({
			error: zodTypeError({ required: "Garantia do produto 2 não informado.", invalidType: "Tipo não válido para a garantia do produto 2." }),
		})
		.optional()
		.nullable(),
	"DESCRIÇÃO SERVIÇO 1": z.string({
		error: zodTypeError({ required: "Descrição do serviço 1 não informada.", invalidType: "Tipo não válido para a descrição do serviço 1." }),
	}),
	"GARANTIA SERVIÇO 1": z.number({
		error: zodTypeError({ required: "Garantia do serviço 1 não informada.", invalidType: "Tipo não válido para a garantia do serviço 1." }),
	}),
	"DESCRIÇÃO SERVIÇO 2": z
		.string({
			error: zodTypeError({ required: "Descrição do serviço 2 não informada.", invalidType: "Tipo não válido para a descrição do serviço 2." }),
		})
		.optional()
		.nullable(),
	"GARANTIA SERVIÇO 2": z
		.number({
			error: zodTypeError({ required: "Garantia do serviço 2 não informada.", invalidType: "Tipo não válido para a garantia do serviço 2." }),
		})
		.optional()
		.nullable(),
	EXCLUIR: z.union([z.literal("SIM"), z.literal("NÃO")], {
		error: zodTypeError({ required: "Operação de exclusão não informada não informado.", invalidType: "Tipo não válido para a operação de exclusão." }),
	}),
});

export type TBulkOperationKit = z.infer<typeof KitsBulkOperationItemSchema>;
