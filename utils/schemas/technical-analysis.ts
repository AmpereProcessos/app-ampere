import { z } from "zod";
import { TechnicalAnalysisSolicitationTypes } from "../select-options";
import { PurchaseCompositionItemCategoryEnum } from "./purchases";
import { zodTypeError } from "@/lib/zod-errors";

const EquipmentSchema = z.object({
	id: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para ID do módulo." }) }).optional().nullable(),
	categoria: z.union([
		z.literal("MÓDULO"),
		z.literal("INVERSOR"),
		z.literal("INSUMO"),
		z.literal("ESTRUTURA"),
		z.literal("PADRÃO"),
		z.literal("OUTROS"),
	]),
	fabricante: z.string({ error: zodTypeError({ required: "Fabricante do módulo não informado.", invalidType: "Tipo não válido para o fabricante do módulo." }) }),
	modelo: z.string({ error: zodTypeError({ required: "Modelo do módulo não informado.", invalidType: "Tipo não válido para o modelo do módulo." }) }),
	qtde: z.number({ error: zodTypeError({ required: "Quantidade do módulo não informada.", invalidType: "Tipo não válido para a quantidade do módulo." }) }),
	potencia: z
		.number({ error: zodTypeError({ required: "Potência do módulo não informada.", invalidType: "Tipo não válido para a potência do módulo." }) })
		.optional()
		.nullable(),
});
export type TEquipment = z.infer<typeof EquipmentSchema>;

const TechnicalAnalysisPendencyCategoriesSchema = z.enum(["PENDÊNCIA COMERCIAL", "PENDÊNCIA TERCEIROS", "PENDÊNCIA CONCESSIONÁRIA", "OUTROS"], {
	error: zodTypeError({ required: "Categoria de pendência não informada.", invalidType: "Tipo não válido para categoria de pendência." }),
});
export type TTechnicalAnalysisPendencyCategory = z.infer<typeof TechnicalAnalysisPendencyCategoriesSchema>;
export const GeneralTechnicalAnalysisSchema = z.object({
	idParceiro: z.string({
		error: zodTypeError({ required: "ID de referência do parceiro não informado.", invalidType: "Tipo não válido para o ID de referência do parceiro." }),
	}),
	nome: z.string({ error: zodTypeError({ required: "Nome da análise técnica não informado.", invalidType: "Tipo não válido para o nome da análise técnica." }) }),
	idAnaliseReferencia: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID da análise de referência." }) }).optional().nullable(),
	status: z.string({
		error: zodTypeError({ required: "Status da análise técnica não informado.", invalidType: "Tipo não válido para o status da análise técnica." }),
	}), // create a list of options
	complexidade: z
		.union([z.literal("SIMPLES"), z.literal("INTERMEDIÁRIO"), z.literal("COMPLEXO")], {
			error: zodTypeError({ required: "Complexidade da análise técnica não informada.", invalidType: "Tipo não válido para a complexidade da análise técnica." }),
		})
		.optional()
		.nullable(),
	// [APPLICANT INPUT] an url link for a Google Drive folder, or any other cloud stored resource
	arquivosAuxiliares: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o link de arquivos auxiliares." }) }).optional().nullable(), // link de fotos do drone, por exemplo
	// [ANALISTS INPUT] a list of pendencies for the conclution of the analysis
	pendencias: z.array(
		z.object({
			categoria: TechnicalAnalysisPendencyCategoriesSchema,
			descricao: z.string({
				error: zodTypeError({ required: "Descrição não válida para a pendência.", invalidType: "Tipo não válido para a descrição da pendência." }),
			}),
			responsavel: z.object({
				id: z
					.string({
						error: zodTypeError({ required: "ID de referência do responsável não fornecido.", invalidType: "Tipo não válido para o ID do responsável." }),
					})
					.optional()
					.nullable(),
				nome: z
					.string({ error: zodTypeError({ required: "Nome do responsável não fornecido.", invalidType: "Tipo não válido para o nome do responsável." }) })
					.optional()
					.nullable(),
				avatar_url: z.string({ error: zodTypeError({ invalidType: "Avatar do responsável não fornecido." }) }).optional().nullable(),
			}),
			finalizado: z.boolean({
				error: zodTypeError({ required: "Status de finalização da pendência não informada.", invalidType: "Tipo não válido para o status de finalização da pendência não informada." }),
			}),
			dataFinalizacao: z.string({ error: zodTypeError({ invalidType: "Tipo inválido para data de finalização da pendência." }) }).optional().nullable(),
			dataInsercao: z.string({ error: zodTypeError({ required: "Date de inserção da pendência não informada." }) }),
		}),
	),
	// [ANALISTS INPUT] a text field for comments for the analysis
	anotacoes: z.string({
		error: zodTypeError({ required: "Anotações da análise técnica não informada.", invalidType: "Tipo não válido para as anotações da análise técnica." }),
	}), // anotações gerais para auxilio ao analista
	// [APPLICANT INPUT] the type of solicitation for the analysis
	tipoSolicitacao: z.enum([TechnicalAnalysisSolicitationTypes[0].value, ...TechnicalAnalysisSolicitationTypes.slice(1).map((p) => p.value)], {
		error: zodTypeError({ required: "Tipo da solicitação de análise não informada.", invalidType: "Tipo não válido para o tipo de solicitação da análise." }),
	}),
	// [APPLICANT INPUT] a text field for comments for the analysis
	comentarios: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para os comentários da análise." }) }).optional().nullable(),
	// [ANALISTS INPUT] the analyst of the analysis
	analista: z
		.object({
			id: z.union([z.number(), z.string()], {
				error: zodTypeError({ required: "ID de referência do analista não informado.", invalidType: "Tipo não válido para o ID de referência do analista." }),
			}),
			nome: z.string({ error: zodTypeError({ required: "Nome do analista não informado.", invalidType: "Tipo não válido para o nome do analista." }) }),
			apelido: z.string({ error: zodTypeError({ required: "Apelido do analista não informado.", invalidType: "Tipo não válido para o apelido do analista." }) }),
			avatar_url: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o avatar do analista." }) }).optional().nullable(),
		})
		.optional()
		.nullable(),
	// [APPLICANT INPUT] the requester/application of the analysis
	requerente: z.object({
		id: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do requerente." }) }),
		nome: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome do requerente." }) }).optional().nullable(),
		apelido: z.string({
			error: zodTypeError({ required: "Apelido do requerente não informado.", invalidType: "Tipo não válido para o apelido do requerente." }),
		}),
		avatar_url: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o avatar do requerente." }) }).optional().nullable(),
		contato: z.string({
			error: zodTypeError({ required: "Contato do requerente não informado.", invalidType: "Tipo não válido para o contato do requerente." }),
		}),
	}),
	// [APPLICANT INPUT] the opportunity/project of the analysis from CRM
	oportunidade: z.object({
		id: z
			.string({
				error: zodTypeError({ required: "ID de referência da oportunidade não informado.", invalidType: "Tipo não válido para o ID de referência da oportunidade." }),
			})
			.optional()
			.nullable(),
		nome: z
			.string({
				error: zodTypeError({ required: "Nome da oportunidade de referência não informado.", invalidType: "Tipo não válido para o nome da oportunidade de referência." }),
			})
			.optional()
			.nullable(),
		identificador: z
			.string({
				error: zodTypeError({ required: "Identificador da oportunidade de referência não informado.", invalidType: "Tipo não válido para o identificador da oportunidade de referência não informado." }),
			})
			.optional()
			.nullable(),
	}),
	idOrdemServico: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID da ordem de serviço." }) }).optional().nullable(),
	// [APPLICANT INPUT] the project of the analysis from our internal ERP
	projeto: z
		.object({
			id: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do projeto." }) }).optional().nullable(),
			nome: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome do projeto." }) }).optional().nullable(),
		})
		.optional()
		.nullable(),
	// [APPLICANT INPUT] the location of the place of the analysis
	localizacao: z.object({
		cep: z.string({
			error: zodTypeError({ required: "CEP da localização de análise não informada.", invalidType: "Tipo não válido para o CEP da localização de análise." }),
		}),
		uf: z
			.string({
				error: zodTypeError({ required: "UF da localização de análise não informada.", invalidType: "Tipo não válido para o UF da localização de análise." }),
			})
			.optional()
			.nullable(),
		cidade: z
			.string({
				error: zodTypeError({ required: "Cidade da localização de análise não informada.", invalidType: "Tipo não válido para o cidade da localização de análise." }),
			})
			.optional()
			.nullable(),
		bairro: z.string({
			error: zodTypeError({ required: "Bairro da localização de análise não informada.", invalidType: "Tipo não válido para o bairro da localização de análise." }),
		}),
		endereco: z.string({
			error: zodTypeError({ required: "Endereço da localização de análise não informada.", invalidType: "Tipo não válido para o endereço da localização de análise." }),
		}),
		numeroOuIdentificador: z.string({
			error: zodTypeError({ required: "Número ou identificador da localização de análise não informada.", invalidType: "Tipo não válido para o número ou identificador da localização de análise." }),
		}),
	}),
	// [APPLICANT INPUT] a list of existing equipments for the analysis
	equipamentosAnteriores: z.array(EquipmentSchema),
	// [APPLICANT INPUT] a list of the new equipments for the analysis
	equipamentos: z.array(EquipmentSchema),
	// [APPLICANT INPUT] a list of applicable power distribution poles to be analized
	padrao: z.array(
		z.object({
			alteracao: z.boolean({
				error: zodTypeError({ required: "Necessidade de alteração do padrão não informada.", invalidType: "Tipo não válido para a necessidade de alteração do padrão." }),
			}),
			tipo: z.union([z.literal("CONTRA À REDE"), z.literal("À FAVOR DA REDE")], {
				error: zodTypeError({ required: "Tipo do padrão não informado.", invalidType: "Tipo não válido para o tipo do padrão." }),
			}), //
			tipoEntrada: z.union([z.literal("AÉREO"), z.literal("SUBTERRÂNEO")], {
				error: zodTypeError({ required: "Tipo da entrada do padrão não informado.", invalidType: "Tipo não válido para o tipo de entrada do padrão." }),
			}), //
			tipoSaida: z.union([z.literal("AÉREO"), z.literal("SUBTERRÂNEO")], {
				error: zodTypeError({ required: "Tipo da saída do padrão não informado.", invalidType: "Tipo não válido para o tipo de saída do padrão." }),
			}), //
			amperagem: z.union([z.string(), z.number()], {
				error: zodTypeError({ required: "Amperagem do padrão não informado.", invalidType: "Tipo não válido para a amperagem do padrão." }),
			}), //
			ligacao: z.string({ error: zodTypeError({ required: "Ligação do padrão não informada.", invalidType: "Tipo não válido para a ligação do padrão." }) }), //
			novaAmperagem: z.union([z.string(), z.number()], { error: zodTypeError({ invalidType: "Tipo não válido para a nova amperagem do padrão." }) }).optional().nullable(), // x
			novaLigacao: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para a nova ligação do padrão." }) }).optional().nullable(), // x
			codigoMedidor: z.string({
				error: zodTypeError({ required: "Código do medidor não informado.", invalidType: "Tipo não válido para o código do medidor do padrão." }),
			}),
			modeloCaixaMedidor: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o modelo da caixa do medidor." }) }).optional().nullable(),
			codigoPosteDerivacao: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o código do poste de derivação." }) }).optional().nullable(), // GO only
		}),
	),
	// [APPLICANT INPUT] data from the energy transformer of the analysis
	transformador: z.object({
		acopladoPadrao: z.boolean({
			error: zodTypeError({ required: "Status de acoplação do padrão não informado.", invalidType: "Tipo não válido para o status de acoplação do padrão." }),
		}),
		codigo: z.string({
			error: zodTypeError({ required: "Código do transformador não informado.", invalidType: "Tipo não válido para o código do transformador." }),
		}),
		potencia: z.number({
			error: zodTypeError({ required: "Potência do transformador não informador.", invalidType: "Tipo não válido para a potência do transformador." }),
		}),
	}),
	// [ANALISTS INPUT] data to be provided for field executors or engineers of the service in question
	execucao: z.object({
		observacoes: z
			.string({ error: zodTypeError({ required: "Observações de execução não informadas.", invalidType: "Tipo não válido para as observações da execução." }) })
			.optional()
			.nullable(),
		memorial: z
			.array(
				z.object({
					topico: z.string({
						error: zodTypeError({ required: "Tópico do memorial de execução não informado.", invalidType: "Tipo não válido para o tópico do memorial de execução não informado." }),
					}), // avaliar telhado, adaptar qgbt, etc
					descricao: z.string({
						error: zodTypeError({ required: "Descrição do memorial de execução não informado.", invalidType: "Tipo não válido para o descrição do memorial de execução não informado." }),
					}),
				}),
			)
			.optional()
			.nullable(),
		espacoQGBT: z.boolean({
			error: zodTypeError({ required: "Status do espaço no QGBT não informado.", invalidType: "Tipo não válido para o status do espaço no QGBT." }),
		}),
	}),
	// [ANALISTS INPUT] a list of topics and descriptions for the analysis
	descritivo: z.array(
		z.object({
			topico: z.string({ error: zodTypeError({ required: "Tópico do descritivo não informado.", invalidType: "Tipo não válido para o tópico do descritivo." }) }),
			descricao: z.string(),
		}),
	),
	// [ANALISTS INPUT] a list of additional services to be provided for the analysis
	servicosAdicionais: z.object({
		alambrado: z
			.union([z.literal("NÃO"), z.literal("SIM - RESPONSABILIDADE DO CLIENTE"), z.literal("SIM - RESPONSABILIDADE DA EMPRESA")], {
				error: zodTypeError({ invalidType: "Tipo não válido para a especificação de execução de alambrado." }),
			})
			.optional()
			.nullable(),
		britagem: z
			.union([z.literal("NÃO"), z.literal("SIM - RESPONSABILIDADE DO CLIENTE"), z.literal("SIM - RESPONSABILIDADE DA EMPRESA")], {
				error: zodTypeError({ invalidType: "Tipo não válido para a especificação de execução de britagem." }),
			})
			.optional()
			.nullable(),
		casaDeMaquinas: z
			.union([z.literal("NÃO"), z.literal("SIM - RESPONSABILIDADE DO CLIENTE"), z.literal("SIM - RESPONSABILIDADE DA EMPRESA")], {
				error: zodTypeError({ invalidType: "Tipo não válido para a especificação de execução de casa de máquinas." }),
			})
			.optional()
			.nullable(),
		barracao: z
			.union([z.literal("NÃO"), z.literal("SIM - RESPONSABILIDADE DO CLIENTE"), z.literal("SIM - RESPONSABILIDADE DA EMPRESA")], {
				error: zodTypeError({ invalidType: "Tipo não válido para a especificação de execução de barracão." }),
			})
			.optional()
			.nullable(),
		roteador: z
			.union([z.literal("NÃO"), z.literal("SIM - RESPONSABILIDADE DO CLIENTE"), z.literal("SIM - RESPONSABILIDADE DA EMPRESA")], {
				error: zodTypeError({ invalidType: "Tipo não válido para a especificação de execução de instação de roteador." }),
			})
			.optional()
			.nullable(),
		limpezaLocal: z
			.union([z.literal("NÃO"), z.literal("SIM - RESPONSABILIDADE DO CLIENTE"), z.literal("SIM - RESPONSABILIDADE DA EMPRESA")], {
				error: zodTypeError({ invalidType: "Tipo não válido para a especificação de execução de limpeza do local." }),
			})
			.optional()
			.nullable(),
		redeReligacao: z
			.union([z.literal("NÃO"), z.literal("SIM - RESPONSABILIDADE DO CLIENTE"), z.literal("SIM - RESPONSABILIDADE DA EMPRESA")], {
				error: zodTypeError({ invalidType: "Tipo não válido para a especificação de execução de rede de religação." }),
			})
			.optional()
			.nullable(),
		terraplanagem: z
			.union([z.literal("NÃO"), z.literal("SIM - RESPONSABILIDADE DO CLIENTE"), z.literal("SIM - RESPONSABILIDADE DA EMPRESA")], {
				error: zodTypeError({ invalidType: "Tipo não válido para a especificação de execução de terraplagem." }),
			})
			.optional()
			.nullable(),
		realimentar: z.boolean({
			error: zodTypeError({ required: "Status da necessidade de realimentação não informada.", invalidType: "Tipo não válido para o status da necessidade de realimentação." }),
		}),
	}),
	// [ANALISTS OR APPLICANT INPUT] data about the analysis
	detalhes: z.object({
		// [ANALISTS OR APPLICANT INPUT] the concessionaire of energy of the analysis
		concessionaria: z.string(),
		// [ANALISTS OR APPLICANT INPUT] the topology of system being analyzed
		topologia: z
			.union([z.literal("MICRO-INVERSOR"), z.literal("INVERSOR")], { error: zodTypeError({ invalidType: "Tipo não válido para a topologia." }) })
			.optional()
			.nullable(),
		// [ANALISTS OR APPLICANT INPUT] the material of the structure of the system being analyzed
		materialEstrutura: z
			.union([z.literal("MADEIRA"), z.literal("FERRO")], { error: zodTypeError({ invalidType: "Tipo não válido para o material da estrutura." }) })
			.optional()
			.nullable(),
		// [ANALISTS OR APPLICANT INPUT] the type of structure of the system being analyzed
		tipoEstrutura: z
			.string({
				error: zodTypeError({ invalidType: "Tipo não válido para o tipo de estrutura." }),
			})
			.optional()
			.nullable(),
		// [ANALISTS OR APPLICANT INPUT] the type of roof of the system being analyzed
		tipoTelha: z
			.string({
				error: zodTypeError({ invalidType: "Tipo não válido para o tipo de telha." }),
			})
			.optional()
			.nullable(),
		// [ANALISTS OR APPLICANT INPUT] the type of fastening of the inverters of the system being analyzed
		fixacaoInversores: z
			.string({
				error: zodTypeError({ invalidType: "Tipo não válido para a fixação dos inversores." }),
			})
			.optional()
			.nullable(),
		// [ANALISTS INPUT] the status of the existence of drone images
		imagensDrone: z.boolean({
			error: zodTypeError({ required: "Status da existência de imagens de drone não informada.", invalidType: "Tipo não válido para o status da existência de imagens de drone." }),
		}),
		// [ANALISTS INPUT] the status of the existence of images of the facade
		imagensFachada: z.boolean({
			error: zodTypeError({ required: "Status da existência de imagens da fachada não informada.", invalidType: "Tipo não válido para o status da existência de imagens da fachada." }),
		}),
		// [ANALISTS INPUT] the status of the existence of images of the satellite
		imagensSatelite: z.boolean({
			error: zodTypeError({ required: "Status da existência de imagens de satélite não informada.", invalidType: "Tipo não válido para o status da existência de imagens de satélite." }),
		}),
		// [ANALISTSINPUT] the status of the existence of measurements from the place of the analysis
		medicoes: z.boolean({
			error: zodTypeError({ required: "Status da existência de imagens de medições não informada.", invalidType: "Tipo não válido para o status da existência de imagens de medições." }),
		}),
		// [ANALISTS OR APPLICANT INPUT] the orientation of installation of the system being analyzed
		orientacao: z.string({
			error: zodTypeError({ required: "Orientação do sistema não informada.", invalidType: "Tipo não válido para a orientação do sistema." }),
		}),
		// [APPLICANT INPUT] the existence of additional tiles in case of need
		telhasReservas: z
			.union([z.literal("NÃO"), z.literal("SIM")], {
				error: zodTypeError({ required: "Existência de telhas reservas não informada.", invalidType: "Tipo não válido para a existência de telhas reservas." }),
			})
			.optional()
			.nullable(),
	}),
	// [ANALISTS OR APPLICANT INPUT] the distances from the system to the internet connection point and the power distribution pole
	distancias: z.object({
		conexaoInternet: z.string({
			error: zodTypeError({ required: "Distância do sistema a um ponto de internet não informada.", invalidType: "Tipo não válido para a distância do sistema a um ponto de internet." }),
		}),
		cabeamentoCA: z.string({
			error: zodTypeError({ required: "Distância do cabeamento CA não informada.", invalidType: "Tipo não válido para distância do cabeamento CA." }),
		}), // inversor ao padrão
		cabeamentoCC: z.string({
			error: zodTypeError({ required: "Distância do cabeamento CC não informada.", invalidType: "Tipo não válido para distância do cabeamento CC." }),
		}), // modulos ao inversor
	}),
	// [ANALISTS OR APPLICANT INPUT] the description of the locations for equipments or infrastructure of the system being analyzed
	locais: z.object({
		aterramento: z
			.string({ error: zodTypeError({ required: "Local de aterramento não informado.", invalidType: "Tipo não válido para o local de aterramento." }) })
			.optional()
			.nullable(),
		inversor: z.string({
			error: zodTypeError({ required: "Local de instalação do inversor não informado.", invalidType: "Tipo não válido para o local de instalação do inversor." }),
		}), // instalação do inversor, varannda, garagem, etc
		modulos: z.string({
			error: zodTypeError({ required: "Local de instalação dos módulos não informado.", invalidType: "Tipo não válido para o local de instalação dos módulos." }),
		}), // instalação dos módulos, telhado, solo em x, solo em y, etc
	}),
	// [ANALISTS INPUT] a list of costs necessary for the execution of the project
	custos: z.array(
		z.object({
			categoria: z
				.union([z.literal("INSTALAÇÃO"), z.literal("PADRÃO"), z.literal("ESTRUTURA"), z.literal("OUTROS")], {
					error: zodTypeError({ invalidType: "Tipo não válido para a categoria de custo." }),
				})
				.optional()
				.nullable(),
			descricao: z.string({ error: zodTypeError({ required: "Descrição do custo não informada.", invalidType: "Tipo não válido para a descrição do custo." }) }),
			qtde: z.number({
				error: zodTypeError({ required: "Quantidade do item de custo não informada.", invalidType: "Tipo não válido para a quantidade do item de custo." }),
			}),
			grandeza: z.string({ error: zodTypeError({ required: "Grandeza do custo não informada.", invalidType: "Tipo não válido para a grandeza do custo." }) }),
			custoUnitario: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para o custo unitário do item de custo." }) }).optional().nullable(),
			total: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para o total do item de custo." }) }).optional().nullable(),
			totalVendaSimples: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para o total do item para venda simples." }) }).optional().nullable(),
			totalVendaFaturavel: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para o total do item para venda faturável." }) }).optional().nullable(),
		}),
	),
	// [ANALISTS INPUT] the allocation of modules derived from availability, shadow and other factors for the analysis
	alocacaoModulos: z.object({
		leste: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para quantidade alocada de modelo para leste." }) }).optional().nullable(),
		nordeste: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para quantidade alocada de modelo para nordeste." }) }).optional().nullable(),
		noroeste: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para quantidade alocada de modelo para noroeste." }) }).optional().nullable(),
		norte: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para quantidade alocada de modelo para norte." }) }).optional().nullable(),
		oeste: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para quantidade alocada de modelo para oeste." }) }).optional().nullable(),
		sudeste: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para quantidade alocada de modelo para sudeste." }) }).optional().nullable(),
		sudoeste: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para quantidade alocada de modelo para sudoeste." }) }).optional().nullable(),
		sul: z.number({ error: zodTypeError({ invalidType: "Tipo não válido para quantidade alocada de modelo para sul." }) }).optional().nullable(),
	}),
	// [ANALISTS INPUT] the drawing (CAD) of the system being analyzed
	desenho: z.object({
		observacoes: z.string({
			error: zodTypeError({ required: "Observações do desenho não informadas.", invalidType: "Tipo não válido para as observações do desenho." }),
		}),
		tipo: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o tipo de desenho." }) }).optional().nullable(), //
		url: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para a URL do desenho." }) }).optional().nullable(),
	}),
	// [ANALISTS INPUT] a list of supplies necessary for the execution of the project
	suprimentos: z
		.object({
			// [ANALISTS INPUT] the observations about the supplies
			observacoes: z.string({
				error: zodTypeError({ required: "Observações de suprimentação não informadas.", invalidType: "Tipo não válido para observações de suprimentos." }),
			}),
			// [ANALISTS INPUT] a list of items necessary for the execution of the project
			itens: z.array(
				z.object({
					idMaterial: z
						.string({
							error: zodTypeError({ required: "ID do material não informado.", invalidType: "Tipo não válido para o ID do material." }),
						})
						.optional()
						.nullable(),
					categoria: PurchaseCompositionItemCategoryEnum.optional().nullable(),
					descricao: z.string({
						error: zodTypeError({ required: "Descrição do item de suprimentação não informada.", invalidType: "Tipo não válido para a descrição do item de suprimentação." }),
					}),
					tipo: z.string({
						error: zodTypeError({ required: "Tipo do item de suprimentação não informada.", invalidType: "Tipo não válido para o tipo do item de suprimentação." }),
					}),
					qtde: z.number({
						error: zodTypeError({ required: "Quantidade do item de suprimentação não informada.", invalidType: "Tipo não válido para a quantidade do item de suprimentação." }),
					}),
					grandeza: z.string({
						error: zodTypeError({ required: "Grandeza do item de suprimentação não informada.", invalidType: "Tipo não válido para a grandeza do item de suprimentação." }),
					}),
					preco: z
						.number({
							error: zodTypeError({ required: "Preço do item de suprimentação não informado.", invalidType: "Tipo não válido para o preço do item de suprimentação." }),
						})
						.optional()
						.nullable(),
				}),
			),
		})
		.optional()
		.nullable(),
	// [ANALISTS INPUT] the conclusion of the analysis
	conclusao: z.object({
		// UTILIZADO PELOS VENDEDORES
		observacoes: z.string({
			error: zodTypeError({ required: "Observações da conclusão não informadas.", invalidType: "Tipo não válido para as observações da conclusão." }),
		}),
		espaco: z.boolean({
			error: zodTypeError({ required: "Status do espaço para execução do serviço não informado.", invalidType: "Tipo não válido para o status do espaço para execução do serviço." }),
		}), // possui espaço pra execução
		inclinacao: z.boolean({
			error: zodTypeError({ required: "Necessidade de estrutura de inclinação não informada.", invalidType: "Tipo não válido para necessidade de estrutura de inclinação." }),
		}), // necessitará estrutura de inclinação
		sombreamento: z.boolean({
			error: zodTypeError({ required: "Existência de sombra não informada.", invalidType: "Tipo não válido para existência de sombra." }),
		}), // possui sombra
		padrao: z
			.union([z.literal("APTO"), z.literal("REFORMAR"), z.literal("TROCAR")], {
				error: zodTypeError({ invalidType: "Tipo não válido para conclusão da condição do padrão de energia." }),
			})
			.optional()
			.nullable(),
		estrutura: z
			.union([z.literal("APTO"), z.literal("CONDENADO"), z.literal("REFORÇAR"), z.literal("AVALIAR NA EXECUÇÃO")], {
				error: zodTypeError({ invalidType: "Tipo não válido para a condição da estrutura de montagem." }),
			})
			.optional()
			.nullable(),
	}),
	dataEfetivacao: z
		.string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de efetivação da análise técnica." }) })
		.datetime({ message: "Formato inválido para a data de efetivação da análise." })
		.optional()
		.nullable(),
	dataInsercao: z
		.string({
			error: zodTypeError({ required: "Data de inserção da análise não informada.", invalidType: "Tipo não válido para a data de inserção da análise." }),
		})
		.datetime(),
});
export type TTechnicalAnalysis = z.infer<typeof GeneralTechnicalAnalysisSchema>;
export type TTechnicalAnalysisDTO = TTechnicalAnalysis & { _id: string };

export type TTechnicalAnalysisSimplified = Pick<
	TTechnicalAnalysis,
	| "nome"
	| "status"
	| "tipoSolicitacao"
	| "complexidade"
	| "oportunidade"
	| "requerente"
	| "localizacao"
	| "dataEfetivacao"
	| "dataInsercao"
	| "analista"
>;
export type TTechnicalAnalysisDTOSimplified = TTechnicalAnalysisSimplified & { _id: string };

export const TechnicalAnalysisSimplifiedProjection = {
	nome: 1,
	status: 1,
	tipoSolicitacao: 1,
	complexidade: 1,
	oportunidade: 1,
	requerente: 1,
	localizacao: 1,
	analista: 1,
	dataEfetivacao: 1,
	dataInsercao: 1,
};

export const PersonalizedTechnicalAnalysisFiltersSchema = z.object({
	name: z.string({ error: zodTypeError({ required: "Filtro de nome não informado.", invalidType: "Tipo não válido para filtro de nome." }) }),
	status: z.array(z.string({ error: zodTypeError({ required: "Status de filtro não informada.", invalidType: "Tipo não válido para status de filtro." }) }), {
		error: zodTypeError({ required: "Lista de status de filtro não informada.", invalidType: "Tipo não válido para lista de status de filtro." }),
	}),
	complexity: z
		.union([z.literal("SIMPLES"), z.literal("INTERMEDIÁRIO"), z.literal("COMPLEXO")], {
			error: zodTypeError({ required: "Filtro de complexidade não informado.", invalidType: "Tipo não válido para filtro de complexidade." }),
		})
		.optional()
		.nullable(),
	city: z.array(z.string({ error: zodTypeError({ required: "Cidade de filtro não informada.", invalidType: "Tipo não válido para cidade de filtro." }) }), {
		error: zodTypeError({ required: "Lista de cidades de filtro não informada.", invalidType: "Tipo não válido para lista de cidades de filtro." }),
	}),
	state: z.array(z.string({ error: zodTypeError({ required: "Estado de filtro não informada.", invalidType: "Tipo não válido para estado de filtro." }) }), {
		error: zodTypeError({ required: "Lista de estados de filtro não informada.", invalidType: "Tipo não válido para lista de estados de filtro." }),
	}),
	type: z.array(
		z.string({
			error: zodTypeError({ required: "Filtro de tipo de solicitação não informado.", invalidType: "Tipo não válido para filtro de tipo de solicitação." }),
		}),
		{
			error: zodTypeError({ required: "Lista de filtro de tipos de solicitação não informada.", invalidType: "Tipo não válido para lista de filtro de tipos de solicitação." }),
		},
	),
	// concluded: z.boolean({ required_error: 'Filtro de somente concluídos não informado.', invalid_type_error: 'Filtro de somente concluídos não informado.' }),
	pending: z.boolean({
		error: zodTypeError({ required: "Filtro de somente pendentes não informado.", invalidType: "Filtro de somente pendentes não informado." }),
	}),
});
export type TPersonalizedTechnicalAnalysisFilter = z.infer<typeof PersonalizedTechnicalAnalysisFiltersSchema>;
export const PersonalizedTechnicalAnalysisQuerySchema = z.object({
	applicants: z
		.array(z.string({ error: zodTypeError({ required: "Requerentes não informados ou inválidos.", invalidType: "Requerentes inválidos." }) }))
		.nullable(),
	partners: z.array(z.string({ error: zodTypeError({ required: "Parceiros não informados ou inválidos.", invalidType: "Parceiros inválidos." }) })).nullable(),
	analysts: z.array(z.string({ error: zodTypeError({ required: "Analistas não informados ou inválidos.", invalidType: "Analistas inválidos." }) })).nullable(),
	filters: PersonalizedTechnicalAnalysisFiltersSchema,
});

export type StructureTypesFromAnalysis = TTechnicalAnalysis["detalhes"]["tipoEstrutura"];
