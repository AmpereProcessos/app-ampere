import z from "zod";
import { type TClientDTO } from "./client.schema";

import type { TActivityDTO } from "./activities.schema";
import type { TProposal } from "./proposal.schema";
import type { TFunnelReference, TFunnelReferenceDTO } from "./funnel-reference.schema";
import type { TPartnerSimplifiedDTO } from "./partner.schema";
import { OpportunityInteractionTypesEnum } from "./opportunity-history.schema";
import { ClientEntitySchema } from "./clients.schema";
import { zodTypeError } from "@/lib/zod-errors";
export const ElectricalInstallationGroupsSchema = z.union(
	[z.literal("RESIDENCIAL"), z.literal("COMERCIAL"), z.literal("INDUSTRIAL"), z.literal("RURAL")],
	{
		error: zodTypeError({ required: "Grupo da instalação elétrica não informado.", invalidType: "Tipo não válido para grupo da instalação elétrica." }),
	},
);

export type ActivitiesByStatus = {
	[key: string]: number;
};
export type TElectricalInstallationGroups = z.infer<typeof ElectricalInstallationGroupsSchema>;

const ElectricalInstallationLigationTypesSchema = z.union([z.literal("NOVA"), z.literal("EXISTENTE")], {
	error: zodTypeError({ required: "Tipo da ligação da instalação não informado.", invalidType: "Tipo não válido para o tipo da ligação da instalação." }),
});

const ElectricalInstallationOwnerTypeSchema = z.union([z.literal("PESSOA FÍSICA"), z.literal("PESSOA JURÍDICA")]);
export type TElectricalInstallationOwnerTypes = z.infer<typeof ElectricalInstallationOwnerTypeSchema>;
export type TElectricalInstallationLigationTypes = z.infer<typeof ElectricalInstallationLigationTypesSchema>;
export const SaleCategorySchema = z.enum(["KIT", "PLANO", "PRODUTOS", "SERVIÇOS"], {
	error: zodTypeError({ required: "Categoria de venda não fornecida.", invalidType: "Tipo não válido para categoria de venda." }),
});
const OpportunityResponsibleSchema = z.object({
	id: z.string({
		error: zodTypeError({ required: "ID do responsável da oportunidade não informado.", invalidType: "Tipo não válido para o ID do responsável." }),
	}),
	nome: z.string({
		error: zodTypeError({ required: "Nome do responsável da oportunidade não informado.", invalidType: "Tipo não válido para o nome do responsável." }),
	}),
	papel: z.string({
		error: zodTypeError({ required: "Papel do responsável da oportunidade não informado.", invalidType: "Tipo não válido para o papel do responsável." }),
	}),
	avatar_url: z
		.string({
			error: zodTypeError({ required: "Avatar do responsável da oportunidade não informado.", invalidType: "Tipo não válido para o avatar do responsável." }),
		})
		.optional()
		.nullable(),
	telefone: z
		.string({
			error: zodTypeError({ required: "Telefone do responsável da oportunidade não informado.", invalidType: "Tipo não válido para o Telefone do responsável." }),
		})
		.optional()
		.nullable(),
	dataInsercao: z
		.string({
			error: zodTypeError({ required: "Data de inserção do responsável da oportunidade não informado.", invalidType: "Tipo não válido para a data de inserção do responsável." }),
		})
		.datetime(),
});
export type TOpportunityResponsible = z.infer<typeof OpportunityResponsibleSchema>;
export type TSaleCategory = z.infer<typeof SaleCategorySchema>;

export const GeneralOpportunitySchema = z.object({
	nome: z.string(),
	idParceiro: z.string(),
	tipo: z.object({
		id: z
			.string({
				error: zodTypeError({ required: "ID de referência do tipo de projeto não encontrado.", invalidType: "Tipo não válido para o ID de referência do tipo de projeto." }),
			})
			.min(12, "Tipo inválido de projeto."),
		titulo: z.string({
			error: zodTypeError({ required: "Titulo do tipo de projeto não encontrado.", invalidType: "Tipo não válido para o titulo do tipo de projeto." }),
		}),
	}),
	categoriaVenda: SaleCategorySchema,
	descricao: z.string(),
	identificador: z.string(),
	responsaveis: z
		.array(OpportunityResponsibleSchema, {
			error: zodTypeError({ required: "Responsável(is) da oportunidade não informados.", invalidType: "Tipo não válido para responsáveis da oportunidade." }),
		})
		.min(1, "É necessário ao menos 1 responsável."),
	segmento: z
		.union([z.literal("RESIDENCIAL"), z.literal("RURAL"), z.literal("COMERCIAL"), z.literal("INDUSTRIAL")])
		.optional()
		.nullable(),
	idCliente: z.string({
		error: zodTypeError({ required: "ID de referência do cliente não informado.", invalidType: "Tipo não válido para ID de referência do cliente." }),
	}),
	cliente: z.object({
		nome: z.string({ error: zodTypeError({ required: "Nome do cliente não informado.", invalidType: "Tipo não válido para nome do cliente." }) }),
		cpfCnpj: z
			.string({ error: zodTypeError({ required: "CPF ou CNPJ do cliente não informado.", invalidType: "Tipo não válido para CPF ou CNPJ do cliente." }) })
			.optional()
			.nullable(),
		telefonePrimario: z.string({
			error: zodTypeError({ required: "Telefone do cliente não informado.", invalidType: "Tipo não válido para telefone do cliente." }),
		}),
		email: z
			.string({ error: zodTypeError({ required: "Email do cliente não informado.", invalidType: "Tipo não válido para email do cliente." }) })
			.optional()
			.nullable(),
		canalAquisicao: z.string({
			error: zodTypeError({ required: "Canal de aquisição do cliente não informado.", invalidType: "Tipo não válido para canal de aquisição do cliente." }),
		}),
	}),
	idPropostaAtiva: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para ID de referência da proposta ativa." }) }).optional().nullable(),
	localizacao: z.object({
		cep: z.string().optional().nullable(),
		uf: z.string(),
		cidade: z.string(),
		bairro: z.string().optional().nullable(),
		endereco: z.string().optional().nullable(),
		numeroOuIdentificador: z.string().optional().nullable(),
		complemento: z.string().optional().nullable(),
		latitude: z.string().optional().nullable(),
		longitude: z.string().optional().nullable(),
		// distancia: z.number().optional().nullable(),
	}),
	perda: z.object({
		idMotivo: z.string().optional().nullable(),
		descricaoMotivo: z.string().optional().nullable(),
		data: z.string().optional().nullable(),
	}),
	ganho: z.object({
		idProposta: z.string().optional().nullable(),
		idProjeto: z.string().optional().nullable(),
		data: z.string().datetime().optional().nullable(),
		idSolicitacao: z.string().optional().nullable(),
		dataSolicitacao: z.string().datetime({ message: "Formato inválido para data de solicitação de contrato." }).optional().nullable(),
	}),
	instalacao: z.object({
		concessionaria: z.string().optional().nullable(),
		numero: z.string().optional().nullable(),
		grupo: ElectricalInstallationGroupsSchema.optional().nullable(),
		tipoLigacao: ElectricalInstallationLigationTypesSchema.optional().nullable(),
		tipoTitular: z
			.union([z.literal("PESSOA FÍSICA"), z.literal("PESSOA JURÍDICA")])
			.optional()
			.nullable(),
		nomeTitular: z.string().optional().nullable(),
	}),
	autor: z.object({
		id: z.string(),
		nome: z.string(),
		avatar_url: z.string().optional().nullable(),
	}),
	idIndicacao: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para o ID de referência da indicação." }),
		})
		.optional()
		.nullable(),
	idMarketing: z.string().optional().nullable(),
	interacoesConfiguracao: z
		.object({
			taxaValor: z
				.number({
					error: zodTypeError({ invalidType: "Tipo não válido para a taxa de valor." }),
				})
				.optional()
				.nullable(),
			taxaMedida: z
				.enum(["DIAS", "SEMANAS", "MESES"], {
					error: zodTypeError({ invalidType: "Tipo não válido para a taxa de medida." }),
				})
				.optional()
				.nullable(),
		})
		.optional()
		.nullable(),
	ultimaInteracao: z
		.object({
			tipo: OpportunityInteractionTypesEnum,
			data: z
				.string({ error: zodTypeError({ invalidType: "Tipo não válido para data de última interação." }) })
				.datetime({ message: "Tipo não válido para data de última interação." })
				.optional()
				.nullable(),
		})
		.optional()
		.nullable(),
	proximaInteracao: z.string().datetime().optional().nullable(),
	dataExclusao: z.string().datetime().optional().nullable(),
	dataInsercao: z.string().datetime(),
	// adicionar contrato e solicitação de contrato futuramente
});
export const InsertOpportunitySchema = z.object({
	nome: z
		.string({ error: zodTypeError({ required: "Nome da oportunidade não informado.", invalidType: "Tipo não válido para nome da oportunidade." }) })
		.min(3, "É necessário um nome de ao menos 3 caractéres para a oportunidade."),
	idParceiro: z.string({
		error: zodTypeError({ required: "Referência a parceiro não informado.", invalidType: "Tipo não válido para a referência de parceiro." }),
	}),
	tipo: z.object({
		id: z
			.string({
				error: zodTypeError({ required: "ID de referência do tipo de projeto não encontrado.", invalidType: "Tipo não válido para o ID de referência do tipo de projeto." }),
			})
			.min(12, "Tipo inválido para ID de tipo deprojeto."),
		titulo: z.string({
			error: zodTypeError({ required: "Titulo do tipo de projeto não encontrado.", invalidType: "Tipo não válido para o titulo do tipo de projeto." }),
		}),
	}),
	categoriaVenda: SaleCategorySchema,
	descricao: z.string({
		error: zodTypeError({ required: "Descrição da oportunidade não informada.", invalidType: "Tipo não válido para descrição da oportunidade." }),
	}),
	identificador: z.string({
		error: zodTypeError({ required: "Identificador da oportunidade não informado.", invalidType: "Tipo inválido para identificador da oportunidade." }),
	}),
	responsaveis: z
		.array(OpportunityResponsibleSchema, {
			error: zodTypeError({ required: "Responsável(is) da oportunidade não informados.", invalidType: "Tipo não válido para responsáveis da oportunidade." }),
		})
		.min(1, "É necessário ao menos 1 responsável."),
	segmento: z
		.union([z.literal("RESIDENCIAL"), z.literal("RURAL"), z.literal("COMERCIAL"), z.literal("INDUSTRIAL")], {
			error: zodTypeError({ required: "Segmento da oportunidade não informado.", invalidType: "Tipo não válido para o segmento da oportunidade." }),
		})
		.optional()
		.nullable(),
	idCliente: z.string({ error: zodTypeError({ required: "Vínculo de cliente não informado.", invalidType: "Tipo não válido para vínculo de cliente." }) }),
	idPropostaAtiva: z.string().optional().nullable(),
	localizacao: z.object({
		cep: z.string().optional().nullable(),
		uf: z.string({
			error: zodTypeError({ required: "UF de localização da oportunidade não informada.", invalidType: "Tipo não válido para a UF de localização da oportunidade." }),
		}),
		cidade: z.string({
			error: zodTypeError({ required: "Cidade de localização da oportunidade não informada.", invalidType: "Tipo não válido para a cidade de localização da oportunidade." }),
		}),
		bairro: z.string().optional().nullable(),
		endereco: z.string().optional().nullable(),
		numeroOuIdentificador: z.string().optional().nullable(),
		complemento: z.string().optional().nullable(),
		latitude: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para latitude da localização da oportunidade." }) }).optional().nullable(),
		longitude: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para longitude da localização da oportunidade." }) }).optional().nullable(),
		// distancia: z.number().optional().nullable(),
	}),
	perda: z.object({
		idMotivo: z.string().optional().nullable(),
		descricaoMotivo: z.string().optional().nullable(),
		data: z.string().datetime({ message: "Formato inválido para data de perda." }).optional().nullable(),
	}),
	ganho: z.object({
		idProposta: z.string().optional().nullable(),
		idProjeto: z.string().optional().nullable(),
		data: z.string().datetime({ message: "Formato inválido para data de ganho." }).optional().nullable(),
		idSolicitacao: z.string().optional().nullable(),
		dataSolicitacao: z.string().datetime({ message: "Formato inválido para data de solicitação de contrato." }).optional().nullable(),
	}),
	instalacao: z.object({
		concessionaria: z.string().optional().nullable(),
		numero: z.string().optional().nullable(),
		grupo: ElectricalInstallationGroupsSchema.optional().nullable(),
		tipoLigacao: ElectricalInstallationLigationTypesSchema.optional().nullable(),
		tipoTitular: z
			.union([z.literal("PESSOA FÍSICA"), z.literal("PESSOA JURÍDICA")])
			.optional()
			.nullable(),
		nomeTitular: z.string().optional().nullable(),
	}),
	autor: z.object({
		id: z.string({
			error: zodTypeError({ required: "ID do criador da oportunidade não informado.", invalidType: "Tipo não válido para id do criador da oportunidade." }),
		}),
		nome: z.string({
			error: zodTypeError({ required: "Nome do criador da oportunidade não informado.", invalidType: "Tipo não válido para nome do criador da oportunidade." }),
		}),
		avatar_url: z.string().optional().nullable(),
	}),
	idIndicacao: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para o ID de referência da indicação." }),
		})
		.optional()
		.nullable(),
	idMarketing: z
		.string({
			error: zodTypeError({ required: "ID de referência do Lead Marketing não fornecido.", invalidType: "Tipo não válido para o ID de referência do Lead Marketing" }),
		})
		.optional()
		.nullable(),
	interacoesConfiguracao: z
		.object({
			taxaValor: z
				.number({
					error: zodTypeError({ invalidType: "Tipo não válido para a taxa de valor." }),
				})
				.optional()
				.nullable(),
			taxaMedida: z
				.enum(["DIAS", "SEMANAS", "MESES"], {
					error: zodTypeError({ invalidType: "Tipo não válido para a taxa de medida." }),
				})
				.optional()
				.nullable(),
		})
		.optional()
		.nullable(),
	ultimaInteracao: z
		.object({
			tipo: OpportunityInteractionTypesEnum,
			data: z
				.string({ error: zodTypeError({ invalidType: "Tipo não válido para data de última interação." }) })
				.datetime({ message: "Tipo não válido para data de última interação." })
				.optional()
				.nullable(),
		})
		.optional()
		.nullable(),
	proximaInteracao: z.string().datetime().optional().nullable(),
	dataExclusao: z
		.string({ error: zodTypeError({ invalidType: "Tipo não válido para data de exclusão." }) })
		.datetime({ message: "Tipo não válido para data de exclusão." })
		.optional()
		.nullable(),
	dataInsercao: z.string().datetime(),
});
export const UpdateOpportunitySchema = z.object({
	_id: z.string({
		error: zodTypeError({ required: "ID de referência da oportunidade não informado.", invalidType: "Tipo não válido para o ID de referência da oportunidade." }),
	}),
	nome: z
		.string({ error: zodTypeError({ required: "Nome da oportunidade não informado.", invalidType: "Tipo não válido para nome da oportunidade." }) })
		.min(3, "É necessário um nome de ao menos 3 caractéres para a oportunidade."),
	idParceiro: z.string({
		error: zodTypeError({ required: "Referência a parceiro não informado.", invalidType: "Tipo não válido para a referência de parceiro." }),
	}),
	tipo: z.object({
		id: z
			.string({
				error: zodTypeError({ required: "ID de referência do tipo de projeto não encontrado.", invalidType: "Tipo não válido para o ID de referência do tipo de projeto." }),
			})
			.min(12, "Tipo inválido para ID de tipo deprojeto."),
		titulo: z.string({
			error: zodTypeError({ required: "Titulo do tipo de projeto não encontrado.", invalidType: "Tipo não válido para o titulo do tipo de projeto." }),
		}),
	}),
	categoriaVenda: SaleCategorySchema,
	descricao: z.string({
		error: zodTypeError({ required: "Descrição da oportunidade não informada.", invalidType: "Tipo não válido para descrição da oportunidade." }),
	}),
	identificador: z.string({
		error: zodTypeError({ required: "Identificador da oportunidade não informado.", invalidType: "Tipo inválido para identificador da oportunidade." }),
	}),
	responsaveis: z
		.array(OpportunityResponsibleSchema, {
			error: zodTypeError({ required: "Responsável(is) da oportunidade não informados.", invalidType: "Tipo não válido para responsáveis da oportunidade." }),
		})
		.min(1, "É necessário ao menos 1 responsável."),
	segmento: z
		.union([z.literal("RESIDENCIAL"), z.literal("RURAL"), z.literal("COMERCIAL"), z.literal("INDUSTRIAL")], {
			error: zodTypeError({ required: "Segmento da oportunidade não informado.", invalidType: "Tipo não válido para o segmento da oportunidade." }),
		})
		.optional()
		.nullable(),
	idCliente: z.string({ error: zodTypeError({ required: "Vínculo de cliente não informado.", invalidType: "Tipo não válido para vínculo de cliente." }) }),
	idPropostaAtiva: z.string().optional().nullable(),
	localizacao: z.object({
		cep: z.string().optional().nullable(),
		uf: z.string({
			error: zodTypeError({ required: "UF de localização da oportunidade não informada.", invalidType: "Tipo não válido para a UF de localização da oportunidade." }),
		}),
		cidade: z.string({
			error: zodTypeError({ required: "Cidade de localização da oportunidade não informada.", invalidType: "Tipo não válido para a cidade de localização da oportunidade." }),
		}),
		bairro: z.string().optional().nullable(),
		endereco: z.string().optional().nullable(),
		numeroOuIdentificador: z.string().optional().nullable(),
		complemento: z.string().optional().nullable(),
		latitude: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para latitude da localização da oportunidade." }) }).optional().nullable(),
		longitude: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para longitude da localização da oportunidade." }) }).optional().nullable(),
		// distancia: z.number().optional().nullable(),
	}),
	perda: z.object({
		idMotivo: z.string().optional().nullable(),
		descricaoMotivo: z.string().optional().nullable(),
		data: z.string().datetime({ message: "Formato inválido para data de perda." }).optional().nullable(),
	}),
	ganho: z.object({
		idProposta: z.string().optional().nullable(),
		idProjeto: z.string().optional().nullable(),
		data: z.string().datetime({ message: "Formato inválido para data de ganho." }).optional().nullable(),
		idSolicitacao: z.string().optional().nullable(),
		dataSolicitacao: z.string().datetime({ message: "Formato inválido para data de solicitação de contrato." }).optional().nullable(),
	}),
	instalacao: z.object({
		concessionaria: z.string().optional().nullable(),
		numero: z.string().optional().nullable(),
		grupo: ElectricalInstallationGroupsSchema.optional().nullable(),
		tipoLigacao: ElectricalInstallationLigationTypesSchema.optional().nullable(),
		tipoTitular: z
			.union([z.literal("PESSOA FÍSICA"), z.literal("PESSOA JURÍDICA")])
			.optional()
			.nullable(),
		nomeTitular: z.string().optional().nullable(),
	}),
	autor: z.object({
		id: z.string({
			error: zodTypeError({ required: "ID do criador da oportunidade não informado.", invalidType: "Tipo não válido para id do criador da oportunidade." }),
		}),
		nome: z.string({
			error: zodTypeError({ required: "Nome do criador da oportunidade não informado.", invalidType: "Tipo não válido para nome do criador da oportunidade." }),
		}),
		avatar_url: z.string().optional().nullable(),
	}),
	idIndicacao: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para o ID de referência da indicação." }),
		})
		.optional()
		.nullable(),
	idMarketing: z
		.string({
			error: zodTypeError({ required: "ID de referência do Lead Marketing não fornecido.", invalidType: "Tipo não válido para o ID de referência do Lead Marketing" }),
		})
		.optional()
		.nullable(),
	interacoesConfiguracao: z
		.object({
			taxaValor: z
				.number({
					error: zodTypeError({ invalidType: "Tipo não válido para a taxa de valor." }),
				})
				.optional()
				.nullable(),
			taxaMedida: z
				.enum(["DIAS", "SEMANAS", "MESES"], {
					error: zodTypeError({ invalidType: "Tipo não válido para a taxa de medida." }),
				})
				.optional()
				.nullable(),
		})
		.optional()
		.nullable(),
	ultimaInteracao: z
		.object({
			tipo: OpportunityInteractionTypesEnum,
			data: z
				.string({ error: zodTypeError({ invalidType: "Tipo não válido para data de última interação." }) })
				.datetime({ message: "Tipo não válido para data de última interação." })
				.optional()
				.nullable(),
		})
		.optional()
		.nullable(),
	proximaInteracao: z.string().datetime().optional().nullable(),
	dataExclusao: z
		.string({ error: zodTypeError({ invalidType: "Tipo não válido para data de exclusão." }) })
		.datetime({ message: "Tipo não válido para data de exclusão." })
		.optional()
		.nullable(),
	dataInsercao: z.string().datetime(),
});
export const OpportunityWithClientSchema = z.object({
	_id: z.string({
		error: zodTypeError({ required: "ID de referência da oportunidade não informado.", invalidType: "Tipo não válido para o ID de referência da oportunidade." }),
	}),
	nome: z
		.string({ error: zodTypeError({ required: "Nome da oportunidade não informado.", invalidType: "Tipo não válido para nome da oportunidade." }) })
		.min(3, "É necessário um nome de ao menos 3 caractéres para a oportunidade."),
	idParceiro: z.string({
		error: zodTypeError({ required: "Referência a parceiro não informado.", invalidType: "Tipo não válido para a referência de parceiro." }),
	}),
	tipo: z.object({
		id: z
			.string({
				error: zodTypeError({ required: "ID de referência do tipo de projeto não encontrado.", invalidType: "Tipo não válido para o ID de referência do tipo de projeto." }),
			})
			.min(12, "Tipo inválido para ID de tipo deprojeto."),
		titulo: z.string({
			error: zodTypeError({ required: "Titulo do tipo de projeto não encontrado.", invalidType: "Tipo não válido para o titulo do tipo de projeto." }),
		}),
	}),
	categoriaVenda: SaleCategorySchema,
	descricao: z.string({
		error: zodTypeError({ required: "Descrição da oportunidade não informada.", invalidType: "Tipo não válido para descrição da oportunidade." }),
	}),
	identificador: z.string({
		error: zodTypeError({ required: "Identificador da oportunidade não informado.", invalidType: "Tipo inválido para identificador da oportunidade." }),
	}),
	responsaveis: z
		.array(OpportunityResponsibleSchema, {
			error: zodTypeError({ required: "Responsável(is) da oportunidade não informados.", invalidType: "Tipo não válido para responsáveis da oportunidade." }),
		})
		.min(1, "É necessário ao menos 1 responsável."),
	segmento: z
		.union([z.literal("RESIDENCIAL"), z.literal("RURAL"), z.literal("COMERCIAL"), z.literal("INDUSTRIAL")], {
			error: zodTypeError({ required: "Segmento da oportunidade não informado.", invalidType: "Tipo não válido para o segmento da oportunidade." }),
		})
		.optional()
		.nullable(),
	idCliente: z.string({ error: zodTypeError({ required: "Vínculo de cliente não informado.", invalidType: "Tipo não válido para vínculo de cliente." }) }),
	cliente: ClientEntitySchema.extend({
		_id: z.string({ error: zodTypeError({ required: "ID do cliente não informado.", invalidType: "Tipo não válido para ID do cliente." }) }),
	}),
	idPropostaAtiva: z.string().optional().nullable(),
	localizacao: z.object({
		cep: z.string().optional().nullable(),
		uf: z.string({
			error: zodTypeError({ required: "UF de localização da oportunidade não informada.", invalidType: "Tipo não válido para a UF de localização da oportunidade." }),
		}),
		cidade: z.string({
			error: zodTypeError({ required: "Cidade de localização da oportunidade não informada.", invalidType: "Tipo não válido para a cidade de localização da oportunidade." }),
		}),
		bairro: z.string().optional().nullable(),
		endereco: z.string().optional().nullable(),
		numeroOuIdentificador: z.string().optional().nullable(),
		complemento: z.string().optional().nullable(),
		latitude: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para latitude da localização da oportunidade." }) }).optional().nullable(),
		longitude: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para longitude da localização da oportunidade." }) }).optional().nullable(),
		// distancia: z.number().optional().nullable(),
	}),
	perda: z.object({
		idMotivo: z.string().optional().nullable(),
		descricaoMotivo: z.string().optional().nullable(),
		data: z.string().datetime({ message: "Formato inválido para data de perda." }).optional().nullable(),
	}),
	ganho: z.object({
		idProposta: z.string().optional().nullable(),
		idProjeto: z.string().optional().nullable(),
		data: z.string().datetime({ message: "Formato inválido para data de ganho." }).optional().nullable(),
		idSolicitacao: z.string().optional().nullable(),
		dataSolicitacao: z.string().datetime({ message: "Formato inválido para data de solicitação de contrato." }).optional().nullable(),
	}),
	instalacao: z.object({
		concessionaria: z.string().optional().nullable(),
		numero: z.string().optional().nullable(),
		grupo: ElectricalInstallationGroupsSchema.optional().nullable(),
		tipoLigacao: ElectricalInstallationLigationTypesSchema.optional().nullable(),
		tipoTitular: z
			.union([z.literal("PESSOA FÍSICA"), z.literal("PESSOA JURÍDICA")])
			.optional()
			.nullable(),
		nomeTitular: z.string().optional().nullable(),
	}),
	autor: z.object({
		id: z.string({
			error: zodTypeError({ required: "ID do criador da oportunidade não informado.", invalidType: "Tipo não válido para id do criador da oportunidade." }),
		}),
		nome: z.string({
			error: zodTypeError({ required: "Nome do criador da oportunidade não informado.", invalidType: "Tipo não válido para nome do criador da oportunidade." }),
		}),
		avatar_url: z.string().optional().nullable(),
	}),
	idMarketing: z
		.string({
			error: zodTypeError({ required: "ID de referência do Lead Marketing não fornecido.", invalidType: "Tipo não válido para o ID de referência do Lead Marketing" }),
		})
		.optional()
		.nullable(),
	interacoesConfiguracao: z
		.object({
			taxaValor: z
				.number({
					error: zodTypeError({ invalidType: "Tipo não válido para a taxa de valor." }),
				})
				.optional()
				.nullable(),
			taxaMedida: z
				.enum(["DIAS", "SEMANAS", "MESES"], {
					error: zodTypeError({ invalidType: "Tipo não válido para a taxa de medida." }),
				})
				.optional()
				.nullable(),
		})
		.optional()
		.nullable(),
	ultimaInteracao: z
		.object({
			tipo: OpportunityInteractionTypesEnum,
			data: z
				.string({ error: zodTypeError({ invalidType: "Tipo não válido para data de última interação." }) })
				.datetime({ message: "Tipo não válido para data de última interação." })
				.optional()
				.nullable(),
		})
		.optional()
		.nullable(),
	proximaInteracao: z.string().datetime().optional().nullable(),
	idIndicacao: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para o ID de referência da indicação." }),
		})
		.optional()
		.nullable(),
	dataExclusao: z
		.string({ error: zodTypeError({ invalidType: "Tipo não válido para data de exclusão." }) })
		.datetime({ message: "Tipo não válido para data de exclusão." })
		.optional()
		.nullable(),
	dataInsercao: z.string().datetime(),
});

export type TOpportunity = z.infer<typeof GeneralOpportunitySchema>;
export type TOpportunitySimplified = Pick<
	TOpportunity,
	| "nome"
	| "idParceiro"
	| "identificador"
	| "tipo"
	| "idMarketing"
	| "idIndicacao"
	| "responsaveis"
	| "cliente"
	| "ganho"
	| "perda"
	| "dataInsercao"
	| "ultimaInteracao"
	| "proximaInteracao"
>;
export const SimplifiedOpportunityProjection = {
	_id: 1,
	nome: 1,
	identificador: 1,
	tipo: 1,
	idParceiro: 1,
	idMarketing: 1,
	idIndicacao: 1,
	responsaveis: 1,
	cliente: 1,
	ganho: 1,
	perda: 1,
	dataInsercao: 1,
	ultimaInteracao: 1,
	proximaInteracao: 1,
};

export type TOpportunitySimplifiedWithProposalAndActivitiesAndFunnels = TOpportunitySimplified & {
	proposta: { nome: TProposal["nome"]; valor: TProposal["valor"]; potenciaPico: TProposal["potenciaPico"] };
	statusAtividades?: ActivitiesByStatus;
	funil: { id: string; idFunil: TFunnelReference["idFunil"]; idEstagio: TFunnelReference["idEstagioFunil"] };
};

export type TOpportunityWithFunnelReferenceAndActivitiesByStatus = TOpportunity & {
	funil: { id: string; idFunil: string; idEstagio: string };
	statusAtividades: ActivitiesByStatus;
};
export type TOpportunityWithFunnelReferenceAndActivities = TOpportunity & {
	funil: { id: string; idFunil: string; idEstagio: string };
	atividades: TActivityDTO[];
};

// export type TOpportunityEntity = TOpportunity & {_id: ObjectId}
// export type TOpportunityEntityWithFunnelReference = TOpportunityEntity & { funil: { id: string; idFunil: string; idEstagio: string } }

export type TOpportunityDTO = TOpportunity & { _id: string };
export type TOpportunitySimplifiedDTO = TOpportunitySimplified & { _id: string };

export type TOpportunitySimplifiedDTOWithProposal = TOpportunitySimplifiedDTO & {
	proposta: { nome: TProposal["nome"]; valor: TProposal["valor"]; potenciaPico: TProposal["potenciaPico"] };
};

export type TOpportunitySimplifiedDTOWithProposalAndActivitiesAndFunnels = TOpportunitySimplifiedDTO & {
	proposta: { nome: TProposal["nome"]; valor: TProposal["valor"]; potenciaPico: TProposal["potenciaPico"] };
	statusAtividades?: ActivitiesByStatus;
	funil: { id: string; idFunil: TFunnelReference["idFunil"]; idEstagio: TFunnelReference["idEstagioFunil"] };
};

export type TOpportunityDTOWithClient = TOpportunityDTO & { cliente: TClientDTO };
export type TOpportunityDTOWithClientAndPartnerAndFunnelReferences = TOpportunityDTO & {
	cliente: TClientDTO;
	parceiro: TPartnerSimplifiedDTO;
	referenciasFunil: TFunnelReferenceDTO[];
};

export type TOpportunityDTOWithFunnelReferenceAndActivitiesByStatus = TOpportunityDTO & {
	funil: { id: string; idFunil: string; idEstagio: string };
	statusAtividades: ActivitiesByStatus;
};
export type TOpportunityDTOWithFunnelReferenceAndActivities = TOpportunityDTO & {
	funil: { id: string; idFunil: string; idEstagio: string };
	atividades: TActivityDTO[];
};

export const SimplifiedOpportunityWithProposalProjection = {
	_id: 1,
	nome: 1,
	identificador: 1,
	tipo: 1,
	idParceiro: 1,
	responsaveis: 1,
	idMarketing: 1,
	idIndicacao: 1,
	"ganho.data": 1,
	"perda.data": 1,
	"proposta.nome": 1,
	"proposta.valor": 1,
	"proposta.potenciaPico": 1,
	ultimaInteracao: 1,
	proximaInteracao: 1,
	dataInsercao: 1,
};

const PersonalizedFieldsFilter = z.enum(["dataInsercao", "ganho.data", "perda.data"], {
	error: zodTypeError({ required: "Filtro de campo de período não informado.", invalidType: "Tipo não válido para o campo de filtro de período." }),
});
const OpportunityPersonalizedFiltersSchema = z.object({
	name: z.string({ error: zodTypeError({ required: "Filtro de nome não informado.", invalidType: "Tipo não válido para o filtro de nome." }) }),
	city: z.array(z.string({ error: zodTypeError({ required: "Cidade de filtro não informada.", invalidType: "Tipo não válido para cidade de filtro." }) }), {
		error: zodTypeError({ required: "Lista de cidades de filtro não informada.", invalidType: "Tipo não válido para lista de cidades de filtro." }),
	}),
	period: z.object({
		after: z
			.string({ error: zodTypeError({ required: "Filtro de depois de não informado.", invalidType: "Tipo não válido para o filtro de depois de." }) })
			.optional()
			.nullable(),
		before: z
			.string({ error: zodTypeError({ required: "Filtro de antes de não informado.", invalidType: "Tipo não válido para o filtro de antes de." }) })
			.optional()
			.nullable(),
		field: PersonalizedFieldsFilter.optional().nullable(),
	}),
});
export type TPersonalizedOpportunitiesFilter = z.infer<typeof OpportunityPersonalizedFiltersSchema>;
export const PersonalizedOpportunityQuerySchema = z.object({
	responsibles: z.array(z.string({ error: zodTypeError({ required: "Autores não informados ou inválidos.", invalidType: "Autores inválidos." }) })).nullable(),
	partners: z.array(z.string({ error: zodTypeError({ required: "Parceiros não informados ou inválidos.", invalidType: "Parceiros inválidos." }) })).nullable(),
	projectTypes: z
		.array(z.string({ error: zodTypeError({ required: "Tipos de projeto não informados ou inválidos.", invalidType: "Tipos de projeto inválidos." }) }))
		.nullable(),
	filters: OpportunityPersonalizedFiltersSchema,
});
