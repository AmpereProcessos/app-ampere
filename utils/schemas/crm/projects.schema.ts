import z, { TypeOf } from "zod";

import { ObjectId } from "mongodb";
import { zodTypeError } from "@/lib/zod-errors";

const GeneralProjectSchema = z.object({
	nome: z.string(),
	tipoProjeto: z.string(),
	identificador: z.string(),
	idOportunidade: z.string().optional().nullable(),
	idParceiro: z.string().optional().nullable(),
	responsavel: z.object({
		id: z.string(),
		nome: z.string(),
		avatar_url: z.string().optional().nullable(),
	}),
	representante: z.object({
		id: z.string(),
		nome: z.string(),
		avatar_url: z.string().optional().nullable(),
	}),
	localizacao: z.object({
		cep: z.string().optional().nullable(),
		uf: z.string(),
		cidade: z.string(),
		bairro: z.string().optional().nullable(),
		endereco: z.string().optional().nullable(),
		numeroOuIdentificador: z.string().optional().nullable(),
		complemento: z.string().optional().nullable(),
		// distancia: z.number().optional().nullable(),
	}),
	clienteId: z.string(),
	propostaAtiva: z.string().optional().nullable(),
	titularInstalacao: z.string().optional().nullable(),
	numeroInstalacaoConcessionaria: z.string().optional().nullable(),
	tipoTitular: z
		.union([z.literal("PESSOA FISICA"), z.literal("PESSOA JURIDICA")])
		.optional()
		.nullable(),
	tipoLigacao: z
		.union([z.literal("EXISTENTE"), z.literal("NOVA")])
		.optional()
		.nullable(),
	tipoInstalacao: z
		.union([z.literal("URBANO"), z.literal("RURAL")])
		.optional()
		.nullable(),
	credor: z.string().optional().nullable(),
	anexos: z
		.object({
			documentoComFoto: z.string().optional().nullable(),
			iptu: z.string().optional().nullable(),
			contaDeEnergia: z.string().optional().nullable(),
			laudo: z.string().optional().nullable(),
		})
		.optional()
		.nullable(),
	descricao: z.string().optional().nullable(),
	funis: z.array(z.object({ id: z.union([z.string(), z.number()]), etapaId: z.union([z.string(), z.number()]) })),
	dataPerda: z.string().optional().nullable(),
	motivoPerda: z.string().optional().nullable(),
	contrato: z
		.object({
			id: z.string().optional().nullable(),
			idProposta: z.string().nullable(),
			dataAssinatura: z.string().optional().nullable(),
		})
		.optional()
		.nullable(),
	solicitacaoContrato: z
		.object({
			id: z.string().optional().nullable(),
			idProposta: z.string().nullable(),
			dataSolicitacao: z.string().optional().nullable(),
		})
		.optional()
		.nullable(),
	idIndicacao: z.string().optional().nullable(),
	dataInsercao: z.string().datetime(),
});

export const InsertProjectSchema = z.object({
	nome: z.string({ error: zodTypeError({ required: "Nome do projeto não fornecido.", invalidType: "Tipo não válido para nome do projeto." }) }),
	tipoProjeto: z.string(),
	identificador: z
		.string({ error: zodTypeError({ required: "Identificador não fornecido.", invalidType: "Tipo não válido para identificador do projeto." }) })
		.optional()
		.nullable(),
	idOportunidade: z
		.string({
			error: zodTypeError({ required: "Oportunidade de referência não fornecida.", invalidType: "Tipo não válido para oportunidade de referência do projeto." }),
		})
		.optional()
		.nullable(),
	idParceiro: z.string().optional().nullable(),
	responsavel: z.object({
		id: z.string({
			error: zodTypeError({ required: "ID do responsável do projeto não fornecido.", invalidType: "Tipo não válido para ID de responsável do projeto." }),
		}),
		nome: z.string({
			error: zodTypeError({ required: "Nome do responsável do projeto não fornecido.", invalidType: "Tipo não válido para nome do responsável do projeto." }),
		}),
		avatar_url: z.string({ error: zodTypeError({ invalidType: "Tipo inválido para o avatar do responsável." }) }).optional().nullable(),
	}),
	representante: z.object({
		id: z.string({
			error: zodTypeError({ required: "ID do representante do projeto não fornecido.", invalidType: "Tipo não válido para ID de representante do projeto." }),
		}),
		nome: z.string({
			error: zodTypeError({ required: "Nome do representante do projeto não fornecido.", invalidType: "Tipo não válido para nome do representante do projeto." }),
		}),
		avatar_url: z.string({ error: zodTypeError({ invalidType: "Tipo inválido para o avatar do representante." }) }).optional().nullable(),
	}),
	localizacao: z.object({
		cep: z
			.string({
				error: zodTypeError({ required: "CEP da localização do projeto não fornecido.", invalidType: "Tipo não válido para CEP da localização do projeto." }),
			})
			.optional()
			.nullable(),
		uf: z.string({
			error: zodTypeError({ required: "Unidade Federativa da localização projeto não fornecido.", invalidType: "Tipo não válido para a Unidade Ferederativa da localização do projeto." }),
		}),
		cidade: z.string({
			error: zodTypeError({ required: "Cidade de localização do projeto não fornecido.", invalidType: "Tipo não válido para cidade de localização do projeto." }),
		}),
		bairro: z
			.string({
				error: zodTypeError({ required: "Bairro de localização do projeto não fornecido.", invalidType: "Tipo não válido para o bairro de localização do projeto." }),
			})
			.optional()
			.nullable(),
		endereco: z
			.string({
				error: zodTypeError({ required: "Endereço de localização do projeto não fornecido.", invalidType: "Tipo não válido para o endereço de localização do projeto." }),
			})
			.optional()
			.nullable(),
		numeroOuIdentificador: z
			.string({
				error: zodTypeError({ required: "Número/identificador de localização do projeto não fornecido.", invalidType: "Tipo não válido para o número/identificador de localização do projeto." }),
			})
			.optional()
			.nullable(),
		complemento: z.string().optional().nullable(),
		// distancia: z.number().optional().nullable(),
	}),
	clienteId: z.string({
		error: zodTypeError({ required: "Referência do cliente do projeto não fornecido.", invalidType: "Tipo não válido para a referência do cliente do projeto." }),
	}),
	propostaAtiva: z
		.string({
			error: zodTypeError({ required: "Referência de proposta ativa do projeto não fornecida.", invalidType: "Tipo não válido para a referência de proposta ativa do projeto." }),
		})
		.optional()
		.nullable(),
	titularInstalacao: z
		.string({
			error: zodTypeError({ required: "Titular da instalação do projeto não fornecido.", invalidType: "Tipo não válido para o titular da instalação do projeto." }),
		})
		.optional()
		.nullable(),
	numeroInstalacaoConcessionaria: z
		.string({
			error: zodTypeError({ required: "Número da instalação do projeto não fornecido.", invalidType: "Tipo não válido para o número da instalação do projeto." }),
		})
		.optional()
		.nullable(),
	tipoTitular: z
		.union([z.literal("PESSOA FISICA"), z.literal("PESSOA JURIDICA")], {
			error: zodTypeError({ required: "Tipo do titular do projeto não fornecido.", invalidType: "Tipo não válido para o titular do projeto do projeto." }),
		})
		.optional()
		.nullable(),
	tipoLigacao: z
		.union([z.literal("EXISTENTE"), z.literal("NOVA")], {
			error: zodTypeError({ required: "Tipo de ligação do projeto não fornecido.", invalidType: "Tipo não válido para o tipo de ligação do projeto." }),
		})
		.optional()
		.nullable(),
	tipoInstalacao: z
		.union([z.literal("URBANO"), z.literal("RURAL")], {
			error: zodTypeError({ required: "Tipo da instalação do projeto não fornecido.", invalidType: "Tipo não válido para o tipo da instalação do projeto." }),
		})
		.optional()
		.nullable(),
	credor: z
		.string({
			error: zodTypeError({ required: "Credor do projeto não fornecido.", invalidType: "Tipo não válido para o credor do projeto." }),
		})
		.optional()
		.nullable(),
	anexos: z
		.object({
			documentoComFoto: z
				.string({
					error: zodTypeError({ required: "Anexo(s) do projeto não fornecido.", invalidType: "Tipo não válido para anexo(s) do projeto." }),
				})
				.optional()
				.nullable(),
			iptu: z
				.string({ error: zodTypeError({ required: "Anexo(s) do projeto não fornecido.", invalidType: "Tipo não válido para anexo(s) do projeto." }) })
				.optional()
				.nullable(),
			contaDeEnergia: z
				.string({
					error: zodTypeError({ required: "Anexo(s) do projeto não fornecido.", invalidType: "Tipo não válido para anexo(s) do projeto." }),
				})
				.optional()
				.nullable(),
			laudo: z
				.string({
					error: zodTypeError({ required: "Anexo(s) do projeto não fornecido.", invalidType: "Tipo não válido para anexo(s) do projeto." }),
				})
				.optional()
				.nullable(),
		})
		.optional()
		.nullable(),
	descricao: z
		.string({
			error: zodTypeError({ required: "Descrição do projeto não fornecida.", invalidType: "Tipo não válido para a descrição do projeto." }),
		})
		.optional()
		.nullable(),
	funis: z.array(z.object({ id: z.union([z.string(), z.number()]), etapaId: z.union([z.string(), z.number()]) }), {
		error: zodTypeError({ required: "Funis de referência do projeto não fornecidos.", invalidType: "Tipo não válido para funis de referência projeto." }),
	}),
	dataPerda: z
		.string({ error: zodTypeError({ required: "Data de perda do projeto não fornecida.", invalidType: "Tipo não válido para a data de perda do projeto." }) })
		.optional()
		.nullable(),
	motivoPerda: z
		.string({ error: zodTypeError({ required: "Motivo de perda do projeto não fornecido.", invalidType: "Tipo não válido para o motivo de perda projeto." }) })
		.optional()
		.nullable(),
	contrato: z
		.object({
			id: z
				.string({
					error: zodTypeError({ required: "Referência de contrato não fornecida.", invalidType: "Tipo não válido para a referência de contrato do projeto." }),
				})
				.optional()
				.nullable(),
			idProposta: z
				.string({
					error: zodTypeError({ required: "Referência de proposta não fornecida.", invalidType: "Tipo não válido para a referência de proposta do projeto." }),
				})
				.nullable(),
			dataAssinatura: z
				.string({
					error: zodTypeError({ required: "Data de assinatura do projeto não fornecida.", invalidType: "Tipo não válido para a data de assinatura do projeto." }),
				})
				.optional()
				.nullable(),
		})
		.optional()
		.nullable(),
	solicitacaoContrato: z
		.object({
			id: z
				.string({
					error: zodTypeError({ required: "Referência de solicitação de contrato não fornecida.", invalidType: "Tipo não válido para a referência de solicitação de contrato do projeto." }),
				})
				.optional()
				.nullable(),
			idProposta: z
				.string({
					error: zodTypeError({ required: "Referência de proposta não fornecida.", invalidType: "Tipo não válido para a referência de proposta do projeto." }),
				})
				.nullable(),
			dataSolicitacao: z
				.string({
					error: zodTypeError({ required: "Data de solicitação de contrato não fornecida.", invalidType: "Tipo não válido para a data de solicitação do projeto." }),
				})
				.optional()
				.nullable(),
		})
		.optional()
		.nullable(),
	idIndicacao: z.string().optional().nullable(),
	dataInsercao: z
		.string({ error: zodTypeError({ required: "Data de inserção não fornecida.", invalidType: "Tipo não válido para a data de inserção do projeto." }) })
		.datetime({ message: "Tipo inválido para data de inserção." }),
});

const ProjectEntitySchema = z.object({
	_id: z.instanceof(ObjectId),
	nome: z.string(),
	tipoProjeto: z.string(),
	identificador: z.string(),
	idOportunidade: z.string().optional().nullable(),
	idParceiro: z.string().optional().nullable(),
	responsavel: z.object({
		id: z.string(),
		nome: z.string(),
		avatar_url: z.string().optional().nullable(),
	}),
	representante: z.object({
		id: z.string(),
		nome: z.string(),
		avatar_url: z.string().optional().nullable(),
	}),
	localizacao: z.object({
		cep: z.string().optional().nullable(),
		uf: z.string(),
		cidade: z.string(),
		bairro: z.string().optional().nullable(),
		endereco: z.string().optional().nullable(),
		numeroOuIdentificador: z.string().optional().nullable(),
		complemento: z.string().optional().nullable(),
		// distancia: z.number().optional().nullable(),
	}),
	clienteId: z.string(),
	propostaAtiva: z.string().optional().nullable(),
	titularInstalacao: z.string().optional().nullable(),
	numeroInstalacaoConcessionaria: z.string().optional().nullable(),
	tipoTitular: z
		.union([z.literal("PESSOA FISICA"), z.literal("PESSOA JURIDICA")])
		.optional()
		.nullable(),
	tipoLigacao: z
		.union([z.literal("EXISTENTE"), z.literal("NOVA")])
		.optional()
		.nullable(),
	tipoInstalacao: z
		.union([z.literal("URBANO"), z.literal("RURAL")])
		.optional()
		.nullable(),
	credor: z.string().optional().nullable(),
	anexos: z
		.object({
			documentoComFoto: z.string().optional().nullable(),
			iptu: z.string().optional().nullable(),
			contaDeEnergia: z.string().optional().nullable(),
			laudo: z.string().optional().nullable(),
		})
		.optional()
		.nullable(),
	descricao: z.string().optional().nullable(),
	funis: z.array(z.object({ id: z.union([z.string(), z.number()]), etapaId: z.union([z.string(), z.number()]) })),
	dataPerda: z.string().optional().nullable(),
	motivoPerda: z.string().optional().nullable(),
	contrato: z
		.object({
			id: z.string().optional().nullable(),
			idProposta: z.string().nullable(),
			dataAssinatura: z.string().optional().nullable(),
		})
		.optional()
		.nullable(),
	solicitacaoContrato: z
		.object({
			id: z.string().optional().nullable(),
			idProposta: z.string().nullable(),
			dataSolicitacao: z.string().optional().nullable(),
		})
		.optional()
		.nullable(),
	idIndicacao: z.string().optional().nullable(),
	dataInsercao: z.string().datetime(),
});

export type TCRMProject = z.infer<typeof GeneralProjectSchema>;

export type TCRMProjectDTO = TCRMProject & { _id: string };
