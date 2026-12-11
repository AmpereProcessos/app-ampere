import { z } from "zod";
import { zodTypeError } from "@/lib/zod-errors";
const TechnicalAnalysisMeasurementTypeEnumSchema = z.enum([
	// Físicas
	"COMPRIMENTO",
	"ÁREA",
	"VOLUME",
	"PESO",
	"PRESSÃO",
	// Elétricas
	"POTÊNCIA",
	"TENSÃO",
	"CORRENTE",
	// Ambientais
	"TEMPERATURA",
	"IRRADIAÇÃO",
	"UMIDADE",
	"VELOCIDADE DO VENTO",
	// Geométricas
	"ÂNGULO",
	"ORIENTAÇÃO",
	// Desempenho
	"EFICIÊNCIA",
	"PERDA",
]);
export type TTechnicalAnalysisMeasurementType = z.infer<typeof TechnicalAnalysisMeasurementTypeEnumSchema>;

const TechnicalAnalysisResultAvaliationLabelEnumSchema = z.enum(["POSITIVO", "NEGATIVO", "ATENÇÃO"]);
export type TTechnicalAnalysisResultAvaliationLabelEnum = z.infer<typeof TechnicalAnalysisResultAvaliationLabelEnumSchema>;

export const TechnicalAnalysisMetadataSolarSchema = z.object({
	potenciaTotalModulos: z.number({
		error: zodTypeError({ required: "Potência total dos módulos não informada.", invalidType: "Tipo não válido para a potência total dos módulos." }),
	}),
	potenciaTotalInversores: z.number({
		error: zodTypeError({ required: "Potência total dos inversores não informada.", invalidType: "Tipo não válido para a potência total dos inversores." }),
	}),
	modulos: z.array(
		z.object({
			ativoFisicoId: z.string({
				error: zodTypeError({ required: "ID do ativo físico não informado.", invalidType: "Tipo não válido para o ID do ativo físico." }),
			}),
			quantidade: z.number({
				error: zodTypeError({ required: "Quantidade de módulos não informada.", invalidType: "Tipo não válido para a quantidade de módulos." }),
			}),
			fabricante: z.string({
				error: zodTypeError({ required: "Fabricante não informado.", invalidType: "Tipo não válido para o fabricante." }),
			}),
			modelo: z.string({
				error: zodTypeError({ required: "Modelo não informado.", invalidType: "Tipo não válido para o modelo." }),
			}),
			potencia: z.number({
				error: zodTypeError({ required: "Potência do módulo não informada.", invalidType: "Tipo não válido para a potência do módulo." }),
			}),
			orientacao: z.string({
				error: zodTypeError({ required: "Orientação não informada.", invalidType: "Tipo não válido para a orientação." }),
			}),
		}),
	),
	analiseAnual: z.array(
		z.object({
			mes: z.number({ error: zodTypeError({ required: "Mês não informado.", invalidType: "Tipo não válido para o mês." }) }),
			fator: z.number({
				error: zodTypeError({ required: "Fator de geração do mês não informado.", invalidType: "Tipo não válido para o fator de geração do mês." }),
			}),
			geracao: z.number({ error: zodTypeError({ required: "Geração do mês não informada.", invalidType: "Tipo não válido para a geração do mês." }) }),
			geracaoIdeal: z
				.number({
					error: zodTypeError({ required: "Geração ideal do mês não informada.", invalidType: "Tipo não válido para a geração ideal do mês." }),
				})
				.optional()
				.nullable(),
			consumo: z.number({ error: zodTypeError({ required: "Consumo do mês não informado.", invalidType: "Tipo não válido para o consumo do mês." }) }),
		}),
	),
	arquivos: z.object({
		desenhoTelhado: z.object({
			url: z
				.string({
					error: zodTypeError({ required: "URL do desenho do telhado não informada.", invalidType: "Tipo não válido para a URL do desenho do telhado." }),
				})
				.optional()
				.nullable(),
			idArquivoReferencia: z
				.string({
					error: zodTypeError({ required: "ID do arquivo de referência do desenho do telhado não informado.", invalidType: "Tipo não válido para o ID do arquivo de referência do desenho do telhado." }),
				})
				.optional()
				.nullable(),
			tamanho: z
				.number({
					error: zodTypeError({ required: "Tamanho do arquivo não informado.", invalidType: "Tipo não válido para o tamanho do arquivo." }),
				})
				.optional()
				.nullable(),
			formato: z
				.string({
					error: zodTypeError({ required: "Formato do arquivo não informado.", invalidType: "Tipo não válido para o formato do arquivo." }),
				})
				.optional()
				.nullable(),
		}),
		diagramaUnifilar: z.object({
			url: z
				.string({
					error: zodTypeError({ required: "URL do diagrama unifilar não informada.", invalidType: "Tipo não válido para a URL do diagrama unifilar." }),
				})
				.optional()
				.nullable(),
			idArquivoReferencia: z
				.string({
					error: zodTypeError({ required: "ID do arquivo de referência do diagrama unifilar não informado.", invalidType: "Tipo não válido para o ID do arquivo de referência do diagrama unifilar." }),
				})
				.optional()
				.nullable(),
			tamanho: z
				.number({
					error: zodTypeError({ required: "Tamanho do arquivo não informado.", invalidType: "Tipo não válido para o tamanho do arquivo." }),
				})
				.optional()
				.nullable(),
			formato: z
				.string({
					error: zodTypeError({ required: "Formato do arquivo não informado.", invalidType: "Tipo não válido para o formato do arquivo." }),
				})
				.optional()
				.nullable(),
		}),
	}),
});
export type TTechnicalAnalysisMetadataSolar = z.infer<typeof TechnicalAnalysisMetadataSolarSchema>;
export const TechnicalAnalysisMetadataSchema = z.object({
	solar: TechnicalAnalysisMetadataSolarSchema,
});
export type TTechnicalAnalysisMetadata = z.infer<typeof TechnicalAnalysisMetadataSchema>;

const TechnicalAnalysisSchema = z.object({
	parceiroId: z.string({
		error: zodTypeError({ required: "ID de referência do parceiro não informado.", invalidType: "Tipo não válido para o ID de referência do parceiro." }),
	}),
	clienteId: z.string({
		error: zodTypeError({ required: "ID de referência do cliente não informado.", invalidType: "Tipo não válido para o ID de referência do cliente." }),
	}),
	propostaVendaId: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID de referência da proposta." }) }).optional().nullable(),
	vendaId: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID de referência da venda." }) }).optional().nullable(),
	projetoId: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID de referência do projeto." }) }).optional().nullable(),
	indexador: z.number({
		error: zodTypeError({ required: "Indexador não informado.", invalidType: "Tipo não válido para o indexador." }),
	}),
	titulo: z.string({
		error: zodTypeError({ required: "Título não informado.", invalidType: "Tipo não válido para o título." }),
	}),
	anotacoes: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para anotações." }) }).optional().nullable(),
	status: z.string({
		error: zodTypeError({ required: "Status não informado.", invalidType: "Tipo não válido para o status." }),
	}),
	localizacaoCep: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para CEP." }) }).optional().nullable(),
	localizacaoUf: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para UF." }) }).optional().nullable(),
	localizacaoCidade: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para cidade." }) }).optional().nullable(),
	localizacaoBairro: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para bairro." }) }).optional().nullable(),
	localizacaoLogradouro: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para logradouro." }) }).optional().nullable(),
	localizacaoNumero: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para número." }) }).optional().nullable(),
	localizacaoComplemento: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para complemento." }) }).optional().nullable(),
	localizacaoLatitude: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para latitude." }) }).optional().nullable(),
	localizacaoLongitude: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para longitude." }) }).optional().nullable(),
	dataPrevisaoEfetivacao: z.date({ error: zodTypeError({ invalidType: "Tipo não válido para data de efetivação." }) }).optional().nullable(),
	dataEfetivacao: z.date({ error: zodTypeError({ invalidType: "Tipo não válido para data de efetivação." }) }).optional().nullable(),
	dataInsercao: z.date({ error: zodTypeError({ invalidType: "Tipo não válido para data de inserção." }) }).optional(),
	metadados: TechnicalAnalysisMetadataSchema.optional().nullable(),
	autorId: z.string({
		error: zodTypeError({ required: "ID de referência do autor não informado.", invalidType: "Tipo não válido para o ID de referência do autor." }),
	}),
});

const TechnicalAnalysisExternalReferenceSchema = z.object({
	parceiroId: z.string({
		error: zodTypeError({ required: "ID de referência do parceiro não informado.", invalidType: "Tipo não válido para o ID de referência do parceiro." }),
	}),
	analiseTecnicaId: z.string({
		error: zodTypeError({ required: "ID de referência da análise técnica não informado.", invalidType: "Tipo não válido para o ID de referência da análise técnica." }),
	}),
	titulo: z.string({
		error: zodTypeError({ required: "Título não informado.", invalidType: "Tipo não válido para o título." }),
	}),
	url: z.string({
		error: zodTypeError({ required: "URL não informada.", invalidType: "Tipo não válido para a URL." }),
	}),
	autorId: z.string({
		error: zodTypeError({ required: "ID de referência do autor não informado.", invalidType: "Tipo não válido para o ID de referência do autor." }),
	}),
});

const TechnicalAnalysisAnalystSchema = z.object({
	parceiroId: z.string({
		error: zodTypeError({ required: "ID de referência do parceiro não informado.", invalidType: "Tipo não válido para o ID de referência do parceiro." }),
	}),
	analiseTecnicaId: z.string({
		error: zodTypeError({ required: "ID de referência da análise técnica não informado.", invalidType: "Tipo não válido para o ID de referência da análise técnica." }),
	}),
	usuarioId: z.string({
		error: zodTypeError({ required: "ID de referência do usuário não informado.", invalidType: "Tipo não válido para o ID de referência do usuário." }),
	}),
});

const TechnicalAnalysisConditionMetadataSchema = z.object({
	tipo: z.string({ error: zodTypeError({ required: "Tipo de metadados não informado." }) }).optional().nullable(),
	dados: z.array(
		z.object({
			titulo: z.string({ error: zodTypeError({ required: "Título do metadado não informado.", invalidType: "Tipo não válido para o título do metadado." }) }),
			identificador: z.string({
				error: zodTypeError({ required: "Identificador do metadado não informado.", invalidType: "Tipo não válido para o identificador do metadado." }),
			}),
			valor: z.string({ error: zodTypeError({ required: "Valor do metadado não informado.", invalidType: "Tipo não válido para o valor do metadado." }) }),
		}),
	),
});
export type TTechnicalAnalysisConditionMetadata = z.infer<typeof TechnicalAnalysisConditionMetadataSchema>;
const TechnicalAnalysisConditionSchema = z.object({
	parceiroId: z.string({
		error: zodTypeError({ required: "ID de referência do parceiro não informado.", invalidType: "Tipo não válido para o ID de referência do parceiro." }),
	}),
	analiseTecnicaId: z.string({
		error: zodTypeError({ required: "ID de referência da análise técnica não informado.", invalidType: "Tipo não válido para o ID de referência da análise técnica." }),
	}),
	titulo: z.string({
		error: zodTypeError({ required: "Título não informado.", invalidType: "Tipo não válido para o título." }),
	}),
	observacoes: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para observações." }) }).optional().nullable(),
	metadata: TechnicalAnalysisConditionMetadataSchema,
});

const TechnicalAnalysisMeasurementSchema = z.object({
	parceiroId: z.string({
		error: zodTypeError({ required: "ID de referência do parceiro não informado.", invalidType: "Tipo não válido para o ID de referência do parceiro." }),
	}),
	analiseTecnicaId: z.string({
		error: zodTypeError({ required: "ID de referência da análise técnica não informado.", invalidType: "Tipo não válido para o ID de referência da análise técnica." }),
	}),
	tipo: TechnicalAnalysisMeasurementTypeEnumSchema,
	titulo: z.string({
		error: zodTypeError({ required: "Título não informado.", invalidType: "Tipo não válido para o título." }),
	}),
	identificador: z.string({
		error: zodTypeError({ required: "Identificador não informado.", invalidType: "Tipo não válido para o identificador." }),
	}),
	valor: z.string({
		error: zodTypeError({ required: "Valor não informado.", invalidType: "Tipo não válido para o valor." }),
	}),
	unidade: z.string({
		error: zodTypeError({ required: "Unidade não informada.", invalidType: "Tipo não válido para a unidade." }),
	}),
	observacoes: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para observações." }) }).optional().nullable(),
});

const TechnicalAnalysisLocationSchema = z.object({
	parceiroId: z.string({
		error: zodTypeError({ required: "ID de referência do parceiro não informado.", invalidType: "Tipo não válido para o ID de referência do parceiro." }),
	}),
	analiseTecnicaId: z.string({
		error: zodTypeError({ required: "ID de referência da análise técnica não informado.", invalidType: "Tipo não válido para o ID de referência da análise técnica." }),
	}),
	titulo: z.string({
		error: zodTypeError({ required: "Título não informado.", invalidType: "Tipo não válido para o título." }),
	}),
	identificador: z.string({
		error: zodTypeError({ required: "Identificador não informado.", invalidType: "Tipo não válido para o identificador." }),
	}),
	local: z.string({
		error: zodTypeError({ required: "Local não informado.", invalidType: "Tipo não válido para o local." }),
	}),
	coordenadasLatitude: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para latitude." }) }).optional().nullable(),
	coordenadasLongitude: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para longitude." }) }).optional().nullable(),
});

const TechnicalAnalysisResultCostSchema = z.object({
	parceiroId: z.string({
		error: zodTypeError({ required: "ID de referência do parceiro não informado.", invalidType: "Tipo não válido para o ID de referência do parceiro." }),
	}),
	analiseTecnicaId: z.string({
		error: zodTypeError({ required: "ID de referência da análise técnica não informado.", invalidType: "Tipo não válido para o ID de referência da análise técnica." }),
	}),
	propostaVendaItemPrecoId: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do item preço da proposta de venda." }) }).optional().nullable(),
	nome: z.string({
		error: zodTypeError({ required: "Título não informado.", invalidType: "Tipo não válido para o título." }),
	}),
	custo: z.number({
		error: zodTypeError({ required: "Valor do custo não informado.", invalidType: "Tipo não válido para o valor do custo." }),
	}),
	observacoes: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para observações." }) }).optional().nullable(),
});

const TechnicalAnalysisResultResourceSchema = z.object({
	parceiroId: z.string({
		error: zodTypeError({ required: "ID de referência do parceiro não informado.", invalidType: "Tipo não válido para o ID de referência do parceiro." }),
	}),
	analiseTecnicaId: z.string({
		error: zodTypeError({ required: "ID de referência da análise técnica não informado.", invalidType: "Tipo não válido para o ID de referência da análise técnica." }),
	}),
	ativoFisicoId: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do ativo físico." }) }),
	quantidade: z.number({
		error: zodTypeError({ required: "Quantidade não informada.", invalidType: "Tipo não válido para a quantidade." }),
	}),
	observacoes: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para observações." }) }).optional().nullable(),
	dataInsercao: z.date({ error: zodTypeError({ invalidType: "Tipo não válido para a data de inserção." }) }).optional(),
});

const TechnicalAnalysisResultConclusionSchema = z.object({
	parceiroId: z.string({
		error: zodTypeError({ required: "ID de referência do parceiro não informado.", invalidType: "Tipo não válido para o ID de referência do parceiro." }),
	}),
	analiseTecnicaId: z.string({
		error: zodTypeError({ required: "ID de referência da análise técnica não informado.", invalidType: "Tipo não válido para o ID de referência da análise técnica." }),
	}),
	titulo: z.string({
		error: zodTypeError({ required: "Nome do custo não informado.", invalidType: "Tipo não válido para o nome do custo." }),
	}),
	conteudo: z.string({
		error: zodTypeError({ required: "Conteúdo não informado.", invalidType: "Tipo não válido para o conteúdo." }),
	}),
	visibilidadeTecnica: z.boolean({
		error: zodTypeError({ required: "Visibilidade técnica não informada.", invalidType: "Tipo não válido para a visibilidade técnica." }),
	}),
	visibilidadePublica: z.boolean({
		error: zodTypeError({ required: "Visibilidade pública não informada.", invalidType: "Tipo não válido para a visibilidade pública." }),
	}),
	autorId: z.string({
		error: zodTypeError({ required: "ID de referência do autor não informado.", invalidType: "Tipo não válido para o ID de referência do autor." }),
	}),
});

const TechnicalAnalysisResultAvaliationSchema = z.object({
	parceiroId: z.string({
		error: zodTypeError({ required: "ID de referência do parceiro não informado.", invalidType: "Tipo não válido para o ID de referência do parceiro." }),
	}),
	analiseTecnicaId: z.string({
		error: zodTypeError({ required: "ID de referência da análise técnica não informado.", invalidType: "Tipo não válido para o ID de referência da análise técnica." }),
	}),
	item: z.string({
		error: zodTypeError({ required: "Item não informado.", invalidType: "Tipo não válido para o item." }),
	}),
	valor: z.string({
		error: zodTypeError({ required: "Valor não informado.", invalidType: "Tipo não válido para o valor." }),
	}),
	rotulo: TechnicalAnalysisResultAvaliationLabelEnumSchema,
});

export {
	TechnicalAnalysisSchema,
	TechnicalAnalysisExternalReferenceSchema,
	TechnicalAnalysisAnalystSchema,
	TechnicalAnalysisConditionSchema,
	TechnicalAnalysisMeasurementSchema,
	TechnicalAnalysisLocationSchema,
	TechnicalAnalysisResultCostSchema,
	TechnicalAnalysisResultResourceSchema,
	TechnicalAnalysisResultConclusionSchema,
	TechnicalAnalysisResultAvaliationSchema,
};
