import { z } from "zod";
import { zodTypeError } from "@/lib/zod-errors";

export const MaterialSupplierSchema = z.object({
	nome: z.string({ error: zodTypeError({ required: "Nome do fornecedor não informado.", invalidType: "Tipo não válido para o nome do fornecedor." }) }),
	telefone: z.string({
		error: zodTypeError({ required: "Telefone do fornecedor não informado.", invalidType: "Tipo não válido para o telefone do fornecedor." }),
	}),
	email: z.string({ error: zodTypeError({ required: "Email do fornecedor não informado.", invalidType: "Tipo não válido para o email do fornecedor." }) }),
	cnpj: z.string({ error: zodTypeError({ required: "CNPJ do fornecedor não informado.", invalidType: "Tipo não válido para o CNPJ do fornecedor." }) }),
	cores: z.object({
		primaria: z.string({
			error: zodTypeError({ required: "Código da cor da etiqueta não fornecido.", invalidType: "Tipo não válido para o código de cor da etiqueta." }),
		}),
		secundaria: z.string({
			error: zodTypeError({ required: "Código da cor secundária da etiqueta não fornecido.", invalidType: "Tipo não válido para o código de cor secundária da etiqueta." }),
		}),
	}),
	dataInsercao: z.string({
		error: zodTypeError({ required: "Data de inserção do fornecedor não informada.", invalidType: "Tipo não válido para a data de inserção do fornecedor." }),
	}),
});
export type TMaterialSupplier = z.infer<typeof MaterialSupplierSchema>;
export type TMaterialSupplierDTO = TMaterialSupplier & { _id: string };

export const GeneralMaterialSchema = z.object({
	alocadorId: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para o ID do alocador do material." }),
		})
		.optional()
		.nullable(),
	idEquipamento: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para o ID do equipamento do material." }),
		})
		.optional()
		.nullable(),
	sku: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para o SKU do material." }),
		})
		.optional()
		.nullable(),
	imagemUrl: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para a imagem de capa do material." }),
		})
		.optional()
		.nullable(),
	nome: z.string({
		error: zodTypeError({ required: "Nome do material não informado.", invalidType: "Tipo não válido para o nome do material." }),
	}),
	nomeTecnico: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome técnico do material." }) }).optional().nullable(),
	preco: z.number({
		error: zodTypeError({ required: "Preço do material não informado.", invalidType: "Tipo não válido para o preço do material." }),
	}),
	qtde: z.number({
		error: zodTypeError({ required: "Quantidade do material não informada.", invalidType: "Tipo não válido para a quantidade do material." }),
	}),
	qtdeMaxima: z
		.number({
			error: zodTypeError({ invalidType: "Tipo não válido para a quantidade máxima do material." }),
		})
		.optional()
		.nullable(),
	qtdeMinima: z
		.number({
			error: zodTypeError({ invalidType: "Tipo não válido para a quantidade mínima do material." }),
		})
		.optional()
		.nullable(),
	localizacao: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para a localização do material." }),
		})
		.optional()
		.nullable(),
	grandeza: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para a grandeza do material." }),
		})
		.optional()
		.nullable(),
	codigo: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para o código do material." }),
		})
		.optional()
		.nullable(),
	anotacoes: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para as anotações do material." }),
		})
		.optional()
		.nullable(),
	recontagem: z
		.object({
			data: z.string({
				error: zodTypeError({ required: "Data de recontagem não informada.", invalidType: "Tipo não válido para a data de recontagem." }),
			}),
			responsavel: z.string({
				error: zodTypeError({ required: "Responsável pela recontagem não informado.", invalidType: "Tipo não válido para o responsável pela recontagem." }),
			}),
		})
		.optional()
		.nullable(),
	fornecedores: z
		.array(
			z.object({
				id: z.string({
					error: zodTypeError({ invalidType: "Tipo não válido para o ID do fornecedor." }),
				}),
				nome: z.string({
					error: zodTypeError({ invalidType: "Tipo não válido para o nome do fornecedor." }),
				}),
				cores: z.object({
					primaria: z.string({
						error: zodTypeError({ required: "Código da cor da etiqueta não fornecido.", invalidType: "Tipo não válido para o código de cor da etiqueta." }),
					}),
					secundaria: z.string({
						error: zodTypeError({ required: "Código da cor secundária da etiqueta não fornecido.", invalidType: "Tipo não válido para o código de cor secundária da etiqueta." }),
					}),
				}),
			}),
			{
				error: zodTypeError({ invalidType: "Tipo não válido para lista de fornecedores." }),
			},
		)
		.optional()
		.nullable(),
	alteracao: z
		.object({
			id: z.string({
				error: zodTypeError({ required: "ID do responsável pela alteração não informado.", invalidType: "Tipo não válido para o ID do responsável pela alteração." }),
			}),
			nome: z.string({
				error: zodTypeError({ required: "Nome do responsável pela alteração não informado.", invalidType: "Tipo não válido para o nome do responsável pela alteração." }),
			}),
			avatar_url: z
				.string({
					error: zodTypeError({ invalidType: "Tipo não válido para o URL do avatar do responsável." }),
				})
				.optional()
				.nullable(),
			dataAlteracao: z.string({
				error: zodTypeError({ required: "Data da última alteração não informada.", invalidType: "Tipo não válido para a data da última alteração." }),
			}),
		})
		.optional()
		.nullable(),
	dataInsercao: z
		.string({
			error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo não válido para a data de inserção." }),
		})
		.datetime({
			message: "Data de inserção não informada ou inválida.",
		}),
	dataExclusao: z
		.string({
			error: zodTypeError({ required: "Data de exclusão não informada.", invalidType: "Tipo não válido para a data de exclusão." }),
		})
		.datetime({
			message: "Data de exclusão não informada ou inválida.",
		})
		.optional()
		.nullable(),
});

export const InsertMaterialSchema = z.object({
	alocadorId: z
		.string({ error: zodTypeError({ required: "Alocador do material não fornecido.", invalidType: "Tipo não válido para o alocador do material." }) })
		.optional()
		.nullable(),
	idEquipamento: z
		.string({
			error: zodTypeError({ required: "ID do equipamento do material não fornecido.", invalidType: "Tipo não válido para o ID do equipamento do material." }),
		})
		.optional()
		.nullable(),
	sku: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para o SKU do material." }),
		})
		.optional()
		.nullable(),
	imagemUrl: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para a imagem de capa do material." }),
		})
		.optional()
		.nullable(),
	nome: z
		.string({ error: zodTypeError({ required: "Nome do material não fornecido.", invalidType: "Tipo não válido para o nome do material." }) })
		.min(3, "Nome do material deve conter ao menos 3 caracteres."),
	nomeTecnico: z
		.string({ error: zodTypeError({ required: "Nome técnico do material não fornecido.", invalidType: "Tipo não válido para o nome técnico do material." }) })
		.optional()
		.nullable(),
	preco: z.number({ error: zodTypeError({ required: "Preço do material não fornecido.", invalidType: "Tipo não válido para o preço do material." }) }),
	qtde: z.number({ error: zodTypeError({ required: "Quantidade do material não fornecido.", invalidType: "Tipo não válido para o quantidade do material." }) }),
	qtdeMaxima: z
		.number({
			error: zodTypeError({ required: "Quantidade máxima do material não fornecido.", invalidType: "Tipo não válido para o quantidade máxima do material." }),
		})
		.optional()
		.nullable(),
	qtdeMinima: z
		.number({
			error: zodTypeError({ required: "Quantidade mínima do material não fornecido.", invalidType: "Tipo não válido para o quantidade mínima do material." }),
		})
		.optional()
		.nullable(),
	localizacao: z
		.string({ error: zodTypeError({ required: "Localização do material não fornecido.", invalidType: "Tipo não válido para o Localização do material." }) })
		.optional()
		.nullable(),
	grandeza: z
		.string({ error: zodTypeError({ required: "Grandeza do material não fornecido.", invalidType: "Tipo não válido para o grandeza do material." }) })
		.optional()
		.nullable(),
	codigo: z
		.string({ error: zodTypeError({ required: "Código do material não fornecido.", invalidType: "Tipo não válido para o código do material." }) })
		.optional()
		.nullable(),
	anotacoes: z.string().optional().nullable(),
	recontagem: z
		.object({
			data: z.string(),
			responsavel: z.string(),
		})
		.optional()
		.nullable(),
	fornecedores: z
		.array(
			z.object({
				id: z.string({
					error: zodTypeError({ invalidType: "Tipo não válido para o ID do fornecedor." }),
				}),
				nome: z.string({
					error: zodTypeError({ invalidType: "Tipo não válido para o nome do fornecedor." }),
				}),
				cores: z.object({
					primaria: z.string({
						error: zodTypeError({ required: "Código da cor da etiqueta não fornecido.", invalidType: "Tipo não válido para o código de cor da etiqueta." }),
					}),
					secundaria: z.string({
						error: zodTypeError({ required: "Código da cor secundária da etiqueta não fornecido.", invalidType: "Tipo não válido para o código de cor secundária da etiqueta." }),
					}),
				}),
			}),
			{
				error: zodTypeError({ invalidType: "Tipo não válido para lista de fornecedores." }),
			},
		)
		.optional()
		.nullable(),
	alteracao: z
		.object({
			id: z.string(),
			nome: z.string(),
			avatar_url: z.string().optional().nullable(),
			dataAlteracao: z.string(),
		})
		.optional()
		.nullable(),
	dataInsercao: z.string({ error: zodTypeError({ required: "Data de inserção não informada." }) }).datetime(),
});

export const InputMaterialUpdateSchema = z.object({
	qtdeEntrada: z.number({
		error: zodTypeError({ required: "Quantidade em entrada não informada.", invalidType: "Tipo não válido para quantidade em entrada." }),
	}),
	precoEntrada: z.number({
		error: zodTypeError({ required: "Preço em entrada não informada.", invalidType: "Tipo não válido para preço em entrada." }),
	}),
});

export type TInputMaterialData = z.infer<typeof InputMaterialUpdateSchema>;
export type TMaterial = z.infer<typeof GeneralMaterialSchema>;
export type TMaterialDTO = TMaterial & { _id: string };

export const MaterialSimplifiedProjection = {
	nome: 1,
	alocadorId: 1,
	qtde: 1,
	codigo: 1,
	preco: 1,
	grandeza: 1,
	imagemUrl: 1,
};
export type TMaterialSimplified = Pick<TMaterial, "nome" | "alocadorId" | "qtde" | "codigo" | "preco" | "grandeza" | "imagemUrl">;
export type TMaterialSimplifiedDTO = TMaterialSimplified & { _id: string };

export type TMaterialSimplifiedWithAlocator = TMaterialSimplified & { alocadorDados?: { _id: string; nome: string } };
export type TMaterialSimplifiedWithAlocatorDTO = TMaterialSimplifiedWithAlocator & { _id: string };

export const QueryVinculationMaterialsFiltersSchema = z.object({
	search: z.string({ error: zodTypeError({ required: "Filtro de pesquisa não informado.", invalidType: "Tipo não válido para o filtro de pesquisa." }) }),
});
export type TQueryVinculationMaterialsFilter = z.infer<typeof QueryVinculationMaterialsFiltersSchema>;

export const QueryMaterialsFiltersSchema = z.object({
	page: z.number({
		error: zodTypeError({ required: "Número da página não informado.", invalidType: "Tipo não válido para o número da página." }),
	}),
	sku: z.string({
		error: zodTypeError({ required: "Filtro de código não informado.", invalidType: "Tipo não válido para o filtro de código." }),
	}),
	location: z.string({
		error: zodTypeError({ required: "Filtro de localização não informado.", invalidType: "Tipo não válido para o filtro de localização." }),
	}),
	suppliers: z.array(
		z.string({
			error: zodTypeError({ required: "Filtro de fornecedor não informado.", invalidType: "Tipo não válido para o filtro de fornecedor." }),
		}),
		{
			error: zodTypeError({ required: "Filtro de fornecedor não informado.", invalidType: "Tipo não válido para o filtro de fornecedor." }),
		},
	),
	name: z.string({
		error: zodTypeError({ required: "Filtro de nome não informado.", invalidType: "Tipo não válido para o filtro de nome." }),
	}),
	quantity: z.object({
		greaterThan: z
			.number({
				error: zodTypeError({ required: "Filtro de quantidade não informado.", invalidType: "Tipo não válido para filtro de quantidade maior que." }),
			})
			.optional()
			.nullable(),
		lessThan: z
			.number({
				error: zodTypeError({ required: "Filtro de quantidade não informado.", invalidType: "Tipo não válido para filtro de quantidade menor que." }),
			})
			.optional()
			.nullable(),
	}),
	price: z.object({
		greaterThan: z
			.number({
				error: zodTypeError({ required: "Filtro de preço não informado.", invalidType: "Tipo não válido para filtro de preço maior que." }),
			})
			.optional()
			.nullable(),
		lessThan: z
			.number({
				error: zodTypeError({ required: "Filtro de preço não informado.", invalidType: "Tipo não válido para filtro de preço menor que." }),
			})
			.optional()
			.nullable(),
	}),
	period: z.object({
		field: z.enum(["dataInsercao"]).optional().nullable(),
		after: z
			.string({
				error: zodTypeError({ required: "Filtros de período não informados.", invalidType: "Tipo não válido para os filtros de período." }),
			})
			.optional()
			.nullable(),
		before: z
			.string({
				error: zodTypeError({ required: " Filtros de período não informados.", invalidType: "Tipo não válido para os filtros de período." }),
			})
			.optional()
			.nullable(),
	}),
	materialType: z.enum(["equipment-only", "non-equipment-only", "all"]),
	belowMinimum: z.boolean({
		error: zodTypeError({ invalidType: "Tipo não válido para filtro de materiais abaixo do mínimo." }),
	}),
	aboveMaximum: z.boolean({
		error: zodTypeError({ invalidType: "Tipo não válido para filtro de materiais abaixo do mínimo." }),
	}),
	minimumUndefined: z.boolean({
		error: zodTypeError({ invalidType: "Tipo não válido para filtro de materiais com mínimo indefinido." }),
	}),
	maximumUndefined: z.boolean({
		error: zodTypeError({ invalidType: "Tipo não válido para filtro de materiais com máximo indefinido." }),
	}),
});
export type TQueryMaterialsFiltersSchema = z.infer<typeof QueryMaterialsFiltersSchema>;
