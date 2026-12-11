import z from "zod";
import { zodTypeError } from "@/lib/zod-errors";

export const CreateContaAzulSaleV2InputSchema = z.object({
	id_cliente: z
		.string({
			error: zodTypeError({ required: "O ID do cliente é obrigatório", invalidType: "O ID do cliente deve ser uma string" }),
		})
		.describe("O ID do cliente deve ser uma string (uuid)"),
	numero: z
		.number({
			error: zodTypeError({ required: "O número da venda é obrigatório", invalidType: "O número da venda deve ser um número" }),
		})
		.describe("O número da venda deve ser um número"),
	situacao: z
		.enum(["EN_ANDAMENTO", "APROVADO"], {
			error: zodTypeError({ required: "A situação da venda é obrigatória", invalidType: "A situação da venda deve ser uma string" }),
		})
		.describe("A situação da venda deve ser EN_ANDAMENTO ou APROVADO"),
	data_venda: z
		.string({
			error: zodTypeError({ required: "A data da venda é obrigatória", invalidType: "A data da venda deve ser uma string" }),
		})
		.describe("A data da venda deve ser uma string no formato YYYY-MM-DD"),
	id_categoria: z
		.string({
			error: zodTypeError({ required: "O ID da categoria é obrigatório", invalidType: "O ID da categoria deve ser uma string" }),
		})
		.describe("O ID da categoria deve ser uma string (uuid)")
		.optional()
		.nullable(),
	id_centro_custo: z
		.string({
			error: zodTypeError({ required: "O ID do centro de custo é obrigatório", invalidType: "O ID do centro de custo deve ser uma string" }),
		})
		.describe("O ID do centro de custo deve ser uma string (uuid)")
		.optional()
		.nullable(),
	id_vendedor: z
		.string({
			error: zodTypeError({ required: "O ID do vendedor é obrigatório", invalidType: "O ID do vendedor deve ser uma string" }),
		})
		.describe("O ID do vendedor deve ser uma string (uuid)")
		.optional()
		.nullable(),
	observacoes: z
		.string({
			error: zodTypeError({ required: "As observações são obrigatórias", invalidType: "As observações devem ser uma string" }),
		})
		.describe("As observações devem ser uma string")
		.optional()
		.nullable(),
	observacoes_pagamento: z
		.string({
			error: zodTypeError({ required: "As observações de pagamento são obrigatórias", invalidType: "As observações de pagamento devem ser uma string" }),
		})
		.describe("As observações de pagamento devem ser uma string")
		.optional()
		.nullable(),
	itens: z.array(
		z.object({
			descricao: z
				.string({
					error: zodTypeError({ required: "A descrição do item é obrigatória", invalidType: "A descrição do item deve ser uma string" }),
				})
				.describe("A descrição do item deve ser uma string")
				.optional()
				.nullable(),
			id: z
				.string({
					error: zodTypeError({ required: "O ID do item é obrigatório", invalidType: "O ID do item deve ser uma string" }),
				})
				.describe("O ID do item deve ser uma string (uuid)"),
			quantidade: z
				.number({
					error: zodTypeError({ required: "A quantidade do item é obrigatória", invalidType: "A quantidade do item deve ser um número" }),
				})
				.describe("A quantidade do item deve ser um número"),
			valor: z
				.number({
					error: zodTypeError({ required: "O valor do item é obrigatório", invalidType: "O valor do item deve ser um número" }),
				})
				.describe("O valor do item deve ser um número"),
			valor_custo: z
				.number({
					error: zodTypeError({ required: "O valor custo do item é obrigatório", invalidType: "O valor custo do item deve ser um número" }),
				})
				.describe("O valor custo do item deve ser um número")
				.optional()
				.nullable(),
		}),
		{
			error: zodTypeError({ required: "Os itens são obrigatórios", invalidType: "Os itens devem ser um array" }),
		},
	),
	composicao_de_valor: z.object({
		frete: z
			.number({
				error: zodTypeError({ required: "O frete é obrigatório", invalidType: "O frete deve ser um número" }),
			})
			.describe("O frete deve ser um número")
			.optional()
			.nullable(),
		desconto: z.object({
			tipo: z
				.enum(["PORCENTAGEM", "VALOR"], {
					error: zodTypeError({ required: "O tipo de desconto é obrigatório", invalidType: "O tipo de desconto deve ser uma string" }),
				})
				.describe("O tipo de desconto deve ser PORCENTAGEM ou VALOR"),
			valor: z
				.number({
					error: zodTypeError({ required: "O valor do desconto é obrigatório", invalidType: "O valor do desconto deve ser um número" }),
				})
				.describe("O valor do desconto deve ser um número"),
		}),
	}),
	condicao_pagamento: z.object({
		tipo_pagamento: z.enum(
			[
				"BOLETO_BANCARIO",
				"CARTAO_CREDITO",
				"CARTAO_DEBITO",
				"CARTEIRA_DIGITAL",
				"CASHBACK",
				"CHEQUE",
				"CREDITO_LOJA",
				"CREDITO_VIRTUAL",
				"DEPOSITO_BANCARIO",
				"DINHEIRO",
				"OUTRO",
				"DEBITO_AUTOMATICO",
				"CARTAO_CREDITO_VIA_LINK",
				"PIX_PAGAMENTO_INSTANTANEO",
				"PIX_COBRANCA",
				"PROGRAMA_FIDELIDADE",
				"SEM_PAGAMENTO",
				"TRANSFERENCIA_BANCARIA",
				"VALE_ALIMENTACAO",
				"VALE_COMBUSTIVEL",
				"VALE_PRESENTE",
				"VALE_REFEICAO",
			],
			{
				error: zodTypeError({ required: "O tipo de pagamento é obrigatório", invalidType: "O tipo de pagamento deve ser uma string" }),
			},
		),
		id_conta_financeira: z
			.string({
				error: zodTypeError({ required: "O ID da conta financeira é obrigatório", invalidType: "O ID da conta financeira deve ser uma string" }),
			})
			.describe("O ID da conta financeira deve ser uma string (uuid)")
			.optional()
			.nullable(),
		opcao_condicao_pagamento: z
			.enum(["À vista", "30,60,90", "15,30,45", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x", "11x", "12x"], {
				error: zodTypeError({ required: "A opção de condição de pagamento é obrigatória", invalidType: "A opção de condição de pagamento deve ser uma string" }),
			})
			.describe("A opção de condição de pagamento deve ser À vista, 30,60,90, 15,30,45, 1x, 2x, 3x, 4x, 5x, 6x, 7x, 8x, 9x, 10x, 11x, 12x"),
		nsu: z
			.string({
				error: zodTypeError({ required: "O NSU é obrigatório", invalidType: "O NSU deve ser uma string" }),
			})
			.describe("O NSU deve ser uma string")
			.optional()
			.nullable(),
		parcelas: z.array(
			z.object({
				descricao: z
					.string({
						error: zodTypeError({ required: "A descrição da parcela é obrigatória", invalidType: "A descrição da parcela deve ser uma string" }),
					})
					.describe("A descrição da parcela deve ser uma string")
					.optional()
					.nullable(),
				valor: z
					.number({
						error: zodTypeError({ required: "O valor da parcela é obrigatório", invalidType: "O valor da parcela deve ser um número" }),
					})
					.describe("O valor da parcela deve ser um número"),
				data_vencimento: z
					.string({
						error: zodTypeError({ required: "A data de vencimento da parcela é obrigatória", invalidType: "A data de vencimento da parcela deve ser uma string" }),
					})
					.describe("A data de vencimento da parcela deve ser uma string no formato YYYY-MM-DD"),
			}),
			{
				error: zodTypeError({ required: "As parcelas são obrigatórias", invalidType: "As parcelas devem ser um array" }),
			},
		),
	}),
});
export type TCreateContaAzulSaleV2Input = z.infer<typeof CreateContaAzulSaleV2InputSchema>;

export const CreateContaAzulSaleV2OutputSchema = z.object({
	id: z
		.string({
			error: zodTypeError({ invalidType: "O ID da venda deve ser uma string" }),
		})
		.describe("id único da venda")
		.optional()
		.nullable(),
	id_legado: z
		.number({
			error: zodTypeError({ invalidType: "O ID legado deve ser um número" }),
		})
		.describe("id legado necessário para a venda")
		.optional()
		.nullable(),
	id_cliente: z
		.string({
			error: zodTypeError({ invalidType: "O ID do cliente deve ser uma string" }),
		})
		.describe("id do cliente associado à venda")
		.optional()
		.nullable(),
	numero: z
		.number({
			error: zodTypeError({ invalidType: "O número da venda deve ser um número" }),
		})
		.describe("Número da venda")
		.optional()
		.nullable(),
	origem: z
		.string({
			error: zodTypeError({ invalidType: "A origem da venda deve ser uma string" }),
		})
		.describe("Origem da venda")
		.optional()
		.nullable(),
	id_categoria: z
		.string({
			error: zodTypeError({ invalidType: "O ID da categoria deve ser uma string" }),
		})
		.describe("id da categoria da venda")
		.optional()
		.nullable(),
	data_venda: z
		.string({
			error: zodTypeError({ invalidType: "A data da venda deve ser uma string" }),
		})
		.describe("Data da venda")
		.optional()
		.nullable(),
	situacao: z
		.object({
			nome: z
				.string({
					error: zodTypeError({ invalidType: "O nome da situação deve ser uma string" }),
				})
				.describe("Nome da situação")
				.optional()
				.nullable(),
			descricao: z
				.string({
					error: zodTypeError({ invalidType: "A descrição da situação deve ser uma string" }),
				})
				.describe("Descrição da situação")
				.optional()
				.nullable(),
		})
		.describe("Situação da venda")
		.optional()
		.nullable(),
	pendencia: z
		.object({
			nome: z
				.string({
					error: zodTypeError({ invalidType: "O nome da pendência deve ser uma string" }),
				})
				.describe("Nome da pendência")
				.optional()
				.nullable(),
			descricao: z
				.string({
					error: zodTypeError({ invalidType: "A descrição da pendência deve ser uma string" }),
				})
				.describe("Descrição da pendência")
				.optional()
				.nullable(),
		})
		.describe("Pendência da venda")
		.optional()
		.nullable(),
	valor_composicao: z
		.object({
			valor_bruto: z
				.number({
					error: zodTypeError({ invalidType: "O valor bruto deve ser um número" }),
				})
				.describe("Valor bruto da venda")
				.optional()
				.nullable(),
			desconto: z
				.object({
					tipo: z
						.enum(["PORCENTAGEM", "VALOR"], {
							error: zodTypeError({ invalidType: "O tipo de desconto deve ser uma string" }),
						})
						.describe("Tipo de desconto"),
					valor: z
						.number({
							error: zodTypeError({ invalidType: "O valor do desconto deve ser um número" }),
						})
						.describe("Valor do desconto"),
				})
				.describe("Desconto aplicado")
				.optional()
				.nullable(),
			frete: z
				.number({
					error: zodTypeError({ invalidType: "O frete deve ser um número" }),
				})
				.describe("Valor do frete")
				.optional()
				.nullable(),
			valor_liquido: z
				.number({
					error: zodTypeError({ invalidType: "O valor líquido deve ser um número" }),
				})
				.describe("Valor líquido da venda")
				.optional()
				.nullable(),
		})
		.describe("Composição de valor da venda")
		.optional()
		.nullable(),
	condicao_pagamento: z
		.object({
			id_legado: z
				.number({
					error: zodTypeError({ invalidType: "O ID legado da condição de pagamento deve ser um número" }),
				})
				.describe("id legado da condição de pagamento")
				.optional()
				.nullable(),
			tipo_pagamento: z
				.enum(
					[
						"BOLETO_BANCARIO",
						"CARTAO_CREDITO",
						"CARTAO_DEBITO",
						"CARTEIRA_DIGITAL",
						"CASHBACK",
						"CHEQUE",
						"CREDITO_LOJA",
						"CREDITO_VIRTUAL",
						"DEPOSITO_BANCARIO",
						"DINHEIRO",
						"OUTRO",
						"DEBITO_AUTOMATICO",
						"CARTAO_CREDITO_VIA_LINK",
						"PIX_PAGAMENTO_INSTANTANEO",
						"PIX_COBRANCA",
						"PROGRAMA_FIDELIDADE",
						"SEM_PAGAMENTO",
						"TRANSFERENCIA_BANCARIA",
						"VALE_ALIMENTACAO",
						"VALE_COMBUSTIVEL",
						"VALE_PRESENTE",
						"VALE_REFEICAO",
					],
					{
						error: zodTypeError({ invalidType: "O tipo de pagamento deve ser uma string" }),
					},
				)
				.describe("Tipo de pagamento")
				.optional()
				.nullable(),
			id_conta_financeira: z
				.string({
					error: zodTypeError({ invalidType: "O ID da conta financeira deve ser uma string" }),
				})
				.describe("id da conta financeira")
				.optional()
				.nullable(),
			opcao_condicao_pagamento: z
				.string({
					error: zodTypeError({ invalidType: "A opção de condição de pagamento deve ser uma string" }),
				})
				.describe("Opção de condição de pagamento")
				.optional()
				.nullable(),
			parcelas: z
				.array(
					z.object({
						data_vencimento: z
							.string({
								error: zodTypeError({ invalidType: "A data de vencimento deve ser uma string" }),
							})
							.describe("Data de vencimento")
							.optional()
							.nullable(),
						valor: z
							.number({
								error: zodTypeError({ invalidType: "O valor da parcela deve ser um número" }),
							})
							.describe("Valor da parcela")
							.optional()
							.nullable(),
						descricao: z
							.string({
								error: zodTypeError({ invalidType: "A descrição da parcela deve ser uma string" }),
							})
							.describe("Descrição da parcela")
							.optional()
							.nullable(),
						numero: z
							.number({
								error: zodTypeError({ invalidType: "O número da parcela deve ser um número" }),
							})
							.describe("Número da parcela")
							.optional()
							.nullable(),
					}),
					{
						error: zodTypeError({ invalidType: "As parcelas devem ser um array" }),
					},
				)
				.describe("Parcelas da condição de pagamento")
				.optional()
				.nullable(),
			observacoes_pagamento: z
				.string({
					error: zodTypeError({ invalidType: "As observações de pagamento devem ser uma string" }),
				})
				.describe("Observações sobre o pagamento")
				.optional()
				.nullable(),
			nsu: z
				.string({
					error: zodTypeError({ invalidType: "O NSU deve ser uma string" }),
				})
				.describe("NSU")
				.optional()
				.nullable(),
			troco_total: z
				.number({
					error: zodTypeError({ invalidType: "O troco total deve ser um número" }),
				})
				.describe("Troco total")
				.optional()
				.nullable(),
		})
		.describe("Condição de pagamento da venda")
		.optional()
		.nullable(),
	observacoes: z
		.string({
			error: zodTypeError({ invalidType: "As observações devem ser uma string" }),
		})
		.describe("Observações sobre a venda")
		.optional()
		.nullable(),
	id_vendedor: z
		.string({
			error: zodTypeError({ invalidType: "O ID do vendedor deve ser uma string" }),
		})
		.describe("id do vendedor responsável pela venda")
		.optional()
		.nullable(),
	versao: z
		.number({
			error: zodTypeError({ invalidType: "A versão deve ser um número" }),
		})
		.describe("Versão da venda")
		.optional()
		.nullable(),
});
export type TCreateContaAzulSaleV2Output = z.infer<typeof CreateContaAzulSaleV2OutputSchema>;

export const GetContaAzulSaleV2ByIdInputSchema = z.object({
	id: z
		.string({
			error: zodTypeError({ required: "O ID da venda é obrigatório", invalidType: "O ID da venda deve ser uma string" }),
		})
		.describe("O legacy id ou uuid da venda a ser obtida"),
});
export type TGetContaAzulSaleV2ByIdInput = z.infer<typeof GetContaAzulSaleV2ByIdInputSchema>;

export const GetContaAzulSaleV2ByIdOutputSchema = z.object({
	cliente: z
		.object({
			uuid: z
				.string({
					error: zodTypeError({ invalidType: "O UUID do cliente deve ser uma string" }),
				})
				.describe("UUID do cliente")
				.optional()
				.nullable(),
			tipo_pessoa: z
				.string({
					error: zodTypeError({ invalidType: "O tipo de pessoa deve ser uma string" }),
				})
				.describe("Tipo de pessoa")
				.optional()
				.nullable(),
			documento: z
				.string({
					error: zodTypeError({ invalidType: "O documento deve ser uma string" }),
				})
				.describe("Documento")
				.optional()
				.nullable(),
			nome: z
				.string({
					error: zodTypeError({ invalidType: "O nome deve ser uma string" }),
				})
				.describe("Nome")
				.optional()
				.nullable(),
		})
		.describe("Cliente associado à venda")
		.optional()
		.nullable(),
	evento_financeiro: z
		.object({
			id: z
				.string({
					error: zodTypeError({ invalidType: "O ID do evento financeiro deve ser uma string" }),
				})
				.describe("ID do evento financeiro")
				.optional()
				.nullable(),
		})
		.describe("Evento financeiro")
		.optional()
		.nullable(),
	notificacao: z
		.object({
			id_referencia: z
				.string({
					error: zodTypeError({ invalidType: "O ID de referência da notificação deve ser uma string" }),
				})
				.describe("id de referência da notificação")
				.optional()
				.nullable(),
			enviado_para: z
				.string({
					error: zodTypeError({ invalidType: "O campo enviado_para deve ser uma string" }),
				})
				.describe("Enviado para")
				.optional()
				.nullable(),
			enviado_em: z
				.string({
					error: zodTypeError({ invalidType: "O campo enviado_em deve ser uma string" }),
				})
				.describe("Data e hora de envio")
				.optional()
				.nullable(),
			aberto_em: z
				.string({
					error: zodTypeError({ invalidType: "O campo aberto_em deve ser uma string" }),
				})
				.describe("Data e hora de abertura")
				.optional()
				.nullable(),
			status: z
				.enum(["ENVIADO", "LIDO"], {
					error: zodTypeError({ invalidType: "O status da notificação deve ser uma string" }),
				})
				.describe("Status da notificação")
				.optional()
				.nullable(),
		})
		.describe("Notificação")
		.optional()
		.nullable(),
	natureza_operacao: z
		.object({
			tipo_operacao: z
				.enum(["VENDA", "REMESSA", "COMPRA", "DEVOLUCAO"], {
					error: zodTypeError({ invalidType: "O tipo de operação deve ser uma string" }),
				})
				.describe("Tipo de operação")
				.optional()
				.nullable(),
			template_operacao: z
				.enum(
					[
						"VENDA_MERCADORIAS",
						"VENDA_SUFRAMA",
						"VENDA_ENTREGA_FUTURA",
						"VENDA_CONSIGNADA",
						"VENDA_NAO_CONTRIBUINTE",
						"VENDA_EXPORTACAO",
						"VENDA_ORDEM",
						"VENDA_INDUSTRIALIZACAO",
						"PRESTACAO_SERVICO",
					],
					{
						error: zodTypeError({ invalidType: "O template de operação deve ser uma string" }),
					},
				)
				.describe("Template de operação")
				.optional()
				.nullable(),
			label: z
				.string({
					error: zodTypeError({ invalidType: "O label deve ser uma string" }),
				})
				.describe("Label")
				.optional()
				.nullable(),
			mudanca_financeira: z
				.boolean({
					error: zodTypeError({ invalidType: "O campo mudanca_financeira deve ser um boolean" }),
				})
				.describe("Mudança financeira")
				.optional()
				.nullable(),
			mudanca_estoque: z
				.enum(["ENTRADA_ESTOQUE", "SAIDA_ESTOQUE", "NAO_ALTERA_ESTOQUE"], {
					error: zodTypeError({ invalidType: "A mudança de estoque deve ser uma string" }),
				})
				.describe("Mudança de estoque")
				.optional()
				.nullable(),
		})
		.describe("Natureza da operação")
		.optional()
		.nullable(),
	venda: z
		.object({
			id: z
				.string({
					error: zodTypeError({ invalidType: "O ID da negociação deve ser uma string" }),
				})
				.describe("id da negociação")
				.optional()
				.nullable(),
			id_legado: z
				.number({
					error: zodTypeError({ invalidType: "O ID legado deve ser um número" }),
				})
				.describe("ID legado")
				.optional()
				.nullable(),
			tipo_negociacao: z
				.enum(["VENDA", "COMPRA"], {
					error: zodTypeError({ invalidType: "O tipo de negociação deve ser uma string" }),
				})
				.describe("Tipo de negociação")
				.optional()
				.nullable(),
			numero: z
				.number({
					error: zodTypeError({ invalidType: "O número deve ser um número" }),
				})
				.describe("Número da venda")
				.optional()
				.nullable(),
			id_categoria: z
				.string({
					error: zodTypeError({ invalidType: "O ID da categoria deve ser uma string" }),
				})
				.describe("ID da categoria")
				.optional()
				.nullable(),
			data_compromisso: z.any().describe("Data de compromisso").optional().nullable(),
			configuracao_de_desconto: z
				.object({
					tipo_desconto: z
						.enum(["PORCENTAGEM", "VALOR"], {
							error: zodTypeError({ invalidType: "O tipo de desconto deve ser uma string" }),
						})
						.describe("Tipo de desconto")
						.optional()
						.nullable(),
					taxa_desconto: z
						.number({
							error: zodTypeError({ invalidType: "A taxa de desconto deve ser um número" }),
						})
						.describe("Taxa de desconto")
						.optional()
						.nullable(),
				})
				.describe("Configuração de desconto")
				.optional()
				.nullable(),
			composicao_valor: z
				.object({
					valor_bruto: z
						.number({
							error: zodTypeError({ invalidType: "O valor bruto deve ser um número" }),
						})
						.describe("Valor bruto")
						.optional()
						.nullable(),
					desconto: z
						.number({
							error: zodTypeError({ invalidType: "O desconto deve ser um número" }),
						})
						.describe("Desconto")
						.optional()
						.nullable(),
					frete: z
						.number({
							error: zodTypeError({ invalidType: "O frete deve ser um número" }),
						})
						.describe("Frete")
						.optional()
						.nullable(),
					impostos: z
						.number({
							error: zodTypeError({ invalidType: "Os impostos devem ser um número" }),
						})
						.describe("Impostos")
						.optional()
						.nullable(),
					impostos_deduzidos: z
						.number({
							error: zodTypeError({ invalidType: "Os impostos deduzidos devem ser um número" }),
						})
						.describe("Impostos deduzidos")
						.optional()
						.nullable(),
					seguro: z
						.number({
							error: zodTypeError({ invalidType: "O seguro deve ser um número" }),
						})
						.describe("Seguro")
						.optional()
						.nullable(),
					despesas_incidentais: z
						.number({
							error: zodTypeError({ invalidType: "As despesas incidentais devem ser um número" }),
						})
						.describe("Despesas incidentais")
						.optional()
						.nullable(),
					valor_liquido: z
						.number({
							error: zodTypeError({ invalidType: "O valor líquido deve ser um número" }),
						})
						.describe("Valor líquido")
						.optional()
						.nullable(),
				})
				.describe("Composição de valor")
				.optional()
				.nullable(),
			condicao_pagamento: z
				.object({
					tipo_pagamento: z
						.enum(
							[
								"BOLETO_BANCARIO",
								"CARTAO_CREDITO",
								"CARTAO_DEBITO",
								"CARTEIRA_DIGITAL",
								"CASHBACK",
								"CHEQUE",
								"CREDITO_LOJA",
								"CREDITO_VIRTUAL",
								"DEPOSITO_BANCARIO",
								"DINHEIRO",
								"OUTRO",
								"DEBITO_AUTOMATICO",
								"LINK_PAGAMENTO",
								"PAGAMENTO_INSTANTANEO",
								"COBRANCA_PIX",
								"PROGRAMA_FIDELIDADE",
								"SEM_PAGAMENTO",
								"TRANSFERENCIA_BANCARIA",
								"VALE_ALIMENTACAO",
								"VALE_COMBUSTIVEL",
								"VALE_PRESENTE",
								"VALE_REFEICAO",
							],
							{
								error: zodTypeError({ invalidType: "O tipo de pagamento deve ser uma string" }),
							},
						)
						.describe("Tipo de pagamento")
						.optional()
						.nullable(),
					id_conta_financeira: z
						.string({
							error: zodTypeError({ invalidType: "O ID da conta financeira deve ser uma string" }),
						})
						.describe("ID da conta financeira")
						.optional()
						.nullable(),
					pagamento_a_vista: z
						.boolean({
							error: zodTypeError({ invalidType: "O campo pagamento_a_vista deve ser um boolean" }),
						})
						.describe("Pagamento à vista")
						.optional()
						.nullable(),
					parcelas: z
						.array(
							z.object({
								id: z
									.string({
										error: zodTypeError({ invalidType: "O ID da parcela deve ser uma string" }),
									})
									.describe("id da parcela")
									.optional()
									.nullable(),
								numero: z
									.number({
										error: zodTypeError({ invalidType: "O número da parcela deve ser um número" }),
									})
									.describe("Número da parcela")
									.optional()
									.nullable(),
								data_vencimento: z.any().describe("Data de vencimento").optional().nullable(),
								valor: z
									.number({
										error: zodTypeError({ invalidType: "O valor da parcela deve ser um número" }),
									})
									.describe("Valor da parcela")
									.optional()
									.nullable(),
								descricao: z
									.string({
										error: zodTypeError({ invalidType: "A descrição da parcela deve ser uma string" }),
									})
									.describe("Descrição da parcela")
									.optional()
									.nullable(),
							}),
							{
								error: zodTypeError({ invalidType: "As parcelas devem ser um array" }),
							},
						)
						.describe("Parcelas")
						.optional()
						.nullable(),
					observacoes_pagamento: z
						.string({
							error: zodTypeError({ invalidType: "As observações de pagamento devem ser uma string" }),
						})
						.describe("Observações sobre o pagamento")
						.optional()
						.nullable(),
					opcao_condicao_pagamento: z
						.string({
							error: zodTypeError({ invalidType: "A opção de condição de pagamento deve ser uma string" }),
						})
						.describe("Opção de condição de pagamento")
						.optional()
						.nullable(),
					nsu: z
						.string({
							error: zodTypeError({ invalidType: "O NSU deve ser uma string" }),
						})
						.describe("NSU")
						.optional()
						.nullable(),
					pagamento_cartao: z
						.object({
							tipo_bandeira: z
								.enum(
									[
										"VISA",
										"MASTERCARD",
										"AMERICAN_EXPRESS",
										"SOROCRED",
										"DINERS_CLUB",
										"ELO",
										"HIPERCARD",
										"AURA",
										"CABAL",
										"ALELO",
										"BANES_CARD",
										"CALCARDS",
										"CREDZ",
										"DISCOVER",
										"GOODCARD",
										"GREENCARD",
										"HIPER",
										"JCB",
										"MAIS",
										"MAXVAN",
										"POLICARD",
										"REDECOMPRAS",
										"SODEXO",
										"VALECARD",
										"VEROCHEQUE",
										"VR",
										"TICKET",
										"OUTROS",
									],
									{
										error: zodTypeError({ invalidType: "O tipo de bandeira deve ser uma string" }),
									},
								)
								.describe("Tipo de bandeira")
								.optional()
								.nullable(),
							codigo_transacao: z
								.string({
									error: zodTypeError({ invalidType: "O código de transação deve ser uma string" }),
								})
								.describe("Código de transação")
								.optional()
								.nullable(),
							id_adquirente: z
								.number({
									error: zodTypeError({ invalidType: "O ID do adquirente deve ser um número" }),
								})
								.describe("ID do adquirente")
								.optional()
								.nullable(),
						})
						.describe("Pagamento com cartão")
						.optional()
						.nullable(),
				})
				.describe("Condição de pagamento")
				.optional()
				.nullable(),
			total_itens: z
				.object({
					contagem_produtos: z
						.number({
							error: zodTypeError({ invalidType: "A contagem de produtos deve ser um número" }),
						})
						.describe("Contagem de produtos")
						.optional()
						.nullable(),
					contagem_servicos: z
						.number({
							error: zodTypeError({ invalidType: "A contagem de serviços deve ser um número" }),
						})
						.describe("Contagem de serviços")
						.optional()
						.nullable(),
					contagem_nao_conciliados: z
						.number({
							error: zodTypeError({ invalidType: "A contagem de não conciliados deve ser um número" }),
						})
						.describe("Contagem de não conciliados")
						.optional()
						.nullable(),
				})
				.describe("Total de itens")
				.optional()
				.nullable(),
			observacoes: z
				.string({
					error: zodTypeError({ invalidType: "As observações devem ser uma string" }),
				})
				.describe("Observações")
				.optional()
				.nullable(),
			id_cliente: z
				.string({
					error: zodTypeError({ invalidType: "O ID do cliente deve ser uma string" }),
				})
				.describe("ID do cliente")
				.optional()
				.nullable(),
			versao: z
				.number({
					error: zodTypeError({ invalidType: "A versão deve ser um número" }),
				})
				.describe("Versão")
				.optional()
				.nullable(),
			tipo_pendencia: z
				.object({
					nome: z
						.enum(
							[
								"NENHUMA",
								"RESERVA_DE_ESTOQUE",
								"CONCILIACAO_ITENS",
								"PROCESSAMENTO_RESERVA_DE_ESTOQUE",
								"ESPERANDO_CONFIRMACAO",
								"AGUARDANDO_GERACAO_NOTA_FISCAL",
							],
							{
								error: zodTypeError({ invalidType: "O nome da pendência deve ser uma string" }),
							},
						)
						.describe("Nome da pendência")
						.optional()
						.nullable(),
					descricao: z
						.string({
							error: zodTypeError({ invalidType: "A descrição da pendência deve ser uma string" }),
						})
						.describe("Descrição da pendência")
						.optional()
						.nullable(),
				})
				.describe("Tipo de pendência")
				.optional()
				.nullable(),
			situacao: z
				.object({
					nome: z
						.enum(["EM_ANDAMENTO", "APROVADO", "FATURADO", "CANCELADO", "ORCAMENTO", "ORCAMENTO_ACEITO", "ORCAMENTO_RECUSADO", "CONTRATO", "VENDA"], {
							error: zodTypeError({ invalidType: "O nome da situação deve ser uma string" }),
						})
						.describe("Nome da situação")
						.optional()
						.nullable(),
					descricao: z
						.string({
							error: zodTypeError({ invalidType: "A descrição da situação deve ser uma string" }),
						})
						.describe("Descrição da situação")
						.optional()
						.nullable(),
					ativado: z
						.boolean({
							error: zodTypeError({ invalidType: "O campo ativado deve ser um boolean" }),
						})
						.describe("Ativado ou não")
						.optional()
						.nullable(),
				})
				.describe("Situação")
				.optional()
				.nullable(),
			id_natureza_operacao: z
				.string({
					error: zodTypeError({ invalidType: "O ID da natureza de operação deve ser uma string" }),
				})
				.describe("ID da natureza de operação")
				.optional()
				.nullable(),
			id_centro_custo: z
				.string({
					error: zodTypeError({ invalidType: "O ID do centro de custo deve ser uma string" }),
				})
				.describe("ID do centro de custo")
				.optional()
				.nullable(),
			introducao: z
				.string({
					error: zodTypeError({ invalidType: "A introdução deve ser uma string" }),
				})
				.describe("Introdução da venda em orçamento")
				.optional()
				.nullable(),
		})
		.describe("Venda")
		.optional()
		.nullable(),
	vendedor: z
		.object({
			id: z
				.string({
					error: zodTypeError({ invalidType: "O ID do vendedor deve ser uma string" }),
				})
				.describe("id do vendedor")
				.optional()
				.nullable(),
			nome: z
				.string({
					error: zodTypeError({ invalidType: "O nome do vendedor deve ser uma string" }),
				})
				.describe("Nome do vendedor")
				.optional()
				.nullable(),
			id_legado: z
				.number({
					error: zodTypeError({ invalidType: "O ID legado do vendedor deve ser um número" }),
				})
				.describe("id legado do vendedor")
				.optional()
				.nullable(),
		})
		.describe("Vendedor")
		.optional()
		.nullable(),
});
export type TGetContaAzulSaleV2ByIdOutput = z.infer<typeof GetContaAzulSaleV2ByIdOutputSchema>;

export const GetContaAzulSalesV2ByPeriodOutputSchema = z.object({
	totais: z
		.object({
			total: z
				.number({
					error: zodTypeError({ invalidType: "O total deve ser um número" }),
				})
				.describe("Valor total obtido de todas as vendas")
				.optional()
				.nullable(),
			aprovado: z
				.number({
					error: zodTypeError({ invalidType: "O total aprovado deve ser um número" }),
				})
				.describe("Valor obtido das vendas aprovadas")
				.optional()
				.nullable(),
			cancelado: z
				.number({
					error: zodTypeError({ invalidType: "O total cancelado deve ser um número" }),
				})
				.describe("Valor obtido das vendas canceladas")
				.optional()
				.nullable(),
			esperando_aprovacao: z
				.number({
					error: zodTypeError({ invalidType: "O total em aprovação deve ser um número" }),
				})
				.describe("Valor obtido das vendas esperando aprovação")
				.optional()
				.nullable(),
		})
		.describe("Valores de vendas por status")
		.optional()
		.nullable(),
	quantidades: z
		.object({
			total: z
				.number({
					error: zodTypeError({ invalidType: "A quantidade total deve ser um número" }),
				})
				.describe("Quantidade total de vendas realizadas")
				.optional()
				.nullable(),
			aprovado: z
				.number({
					error: zodTypeError({ invalidType: "A quantidade aprovada deve ser um número" }),
				})
				.describe("Quantidade de vendas aprovadas")
				.optional()
				.nullable(),
			cancelado: z
				.number({
					error: zodTypeError({ invalidType: "A quantidade cancelada deve ser um número" }),
				})
				.describe("Quantidade de vendas canceladas")
				.optional()
				.nullable(),
			esperando_aprovacao: z
				.number({
					error: zodTypeError({ invalidType: "A quantidade em aprovação deve ser um número" }),
				})
				.describe("Quantidade de vendas esperando aprovação")
				.optional()
				.nullable(),
		})
		.describe("Quantidades de vendas por status")
		.optional()
		.nullable(),
	total_itens: z
		.number({
			error: zodTypeError({ invalidType: "O total de itens deve ser um número" }),
		})
		.describe("Total de itens")
		.optional()
		.nullable(),
	itens: z
		.array(
			z.object({
				id: z
					.string({
						error: zodTypeError({ invalidType: "O ID da venda deve ser uma string" }),
					})
					.describe("id da venda")
					.optional()
					.nullable(),
				total: z
					.number({
						error: zodTypeError({ invalidType: "O total da venda deve ser um número" }),
					})
					.describe("Total da venda")
					.optional()
					.nullable(),
				id_legado: z
					.number({
						error: zodTypeError({ invalidType: "O ID legado deve ser um número" }),
					})
					.describe("id legado da venda")
					.optional()
					.nullable(),
				data: z
					.string({
						error: zodTypeError({ invalidType: "A data da venda deve ser uma string" }),
					})
					.describe("Data da venda")
					.optional()
					.nullable(),
				criado_em: z.any().describe("Data de criação da venda").optional().nullable(),
				data_alteracao: z
					.string({
						error: zodTypeError({ invalidType: "A data de alteração deve ser uma string" }),
					})
					.describe("Data de alteração da venda")
					.optional()
					.nullable(),
				tipo: z
					.string({
						error: zodTypeError({ invalidType: "O tipo da venda deve ser uma string" }),
					})
					.describe("Tipo da venda")
					.optional()
					.nullable(),
				itens: z
					.string({
						error: zodTypeError({ invalidType: "O tipo de itens deve ser uma string" }),
					})
					.describe("Tipo de itens")
					.optional()
					.nullable(),
				condicao_pagamento: z
					.boolean({
						error: zodTypeError({ invalidType: "A condição de pagamento deve ser um boolean" }),
					})
					.describe("Condição de pagamento")
					.optional()
					.nullable(),
				numero: z
					.number({
						error: zodTypeError({ invalidType: "O número da venda deve ser um número" }),
					})
					.describe("Número da venda")
					.optional()
					.nullable(),
				cliente: z
					.object({
						id: z
							.string({
								error: zodTypeError({ invalidType: "O ID do cliente deve ser uma string" }),
							})
							.describe("id do cliente")
							.optional()
							.nullable(),
						nome: z
							.string({
								error: zodTypeError({ invalidType: "O nome do cliente deve ser uma string" }),
							})
							.describe("Nome do cliente")
							.optional()
							.nullable(),
						email: z
							.string({
								error: zodTypeError({ invalidType: "O email do cliente deve ser uma string" }),
							})
							.describe("Email do cliente")
							.optional()
							.nullable(),
						telefone: z
							.string({
								error: zodTypeError({ invalidType: "O telefone do cliente deve ser uma string" }),
							})
							.describe("Telefone do cliente")
							.optional()
							.nullable(),
						endereco: z
							.string({
								error: zodTypeError({ invalidType: "O endereço do cliente deve ser uma string" }),
							})
							.describe("Endereço do cliente")
							.optional()
							.nullable(),
						cidade: z
							.string({
								error: zodTypeError({ invalidType: "A cidade do cliente deve ser uma string" }),
							})
							.describe("Cidade do cliente")
							.optional()
							.nullable(),
						estado: z
							.string({
								error: zodTypeError({ invalidType: "O estado do cliente deve ser uma string" }),
							})
							.describe("Estado do cliente")
							.optional()
							.nullable(),
						pais: z
							.string({
								error: zodTypeError({ invalidType: "O país do cliente deve ser uma string" }),
							})
							.describe("País do cliente")
							.optional()
							.nullable(),
						cep: z
							.string({
								error: zodTypeError({ invalidType: "O CEP do cliente deve ser uma string" }),
							})
							.describe("CEP do cliente")
							.optional()
							.nullable(),
					})
					.describe("Cliente")
					.optional()
					.nullable(),
				situacao: z
					.object({
						nome: z
							.string({
								error: zodTypeError({ invalidType: "O nome da situação deve ser uma string" }),
							})
							.describe("Nome da situação")
							.optional()
							.nullable(),
						descricao: z
							.string({
								error: zodTypeError({ invalidType: "A descrição da situação deve ser uma string" }),
							})
							.describe("Descrição da situação")
							.optional()
							.nullable(),
					})
					.describe("Situação")
					.optional()
					.nullable(),
				versao: z
					.number({
						error: zodTypeError({ invalidType: "A versão da venda deve ser um número" }),
					})
					.describe("Versão da venda")
					.optional()
					.nullable(),
				status_email: z
					.object({
						status: z
							.string({
								error: zodTypeError({ invalidType: "O status do email deve ser uma string" }),
							})
							.describe("Status")
							.optional()
							.nullable(),
						enviado_em: z
							.string({
								error: zodTypeError({ invalidType: "A data de envio deve ser uma string" }),
							})
							.describe("Data de envio")
							.optional()
							.nullable(),
					})
					.describe("Status de email")
					.optional()
					.nullable(),
				id_contrato: z
					.string({
						error: zodTypeError({ invalidType: "O ID do contrato deve ser uma string" }),
					})
					.describe("id do contrato")
					.optional()
					.nullable(),
			}),
		)
		.describe("Itens das vendas")
		.optional()
		.nullable(),
});
export type TGetContaAzulSalesV2ByPeriodOutput = z.infer<typeof GetContaAzulSalesV2ByPeriodOutputSchema>;

export const GetContaAzulFinancialEventV2ByIdOutputSchema = z.array(
	z.object({
		id: z
			.string({
				error: zodTypeError({ invalidType: "O ID do evento financeiro deve ser uma string" }),
			})
			.describe("Identificador único do evento")
			.optional()
			.nullable(),
		versao: z
			.number({
				error: zodTypeError({ invalidType: "A versão deve ser um número" }),
			})
			.describe("Versão do evento")
			.optional()
			.nullable(),
		referencia: z
			.string({
				error: zodTypeError({ invalidType: "A referência deve ser uma string" }),
			})
			.describe("Referência do evento")
			.optional()
			.nullable(),
		indice: z
			.number({
				error: zodTypeError({ invalidType: "O índice deve ser um número" }),
			})
			.describe("Índice do evento")
			.optional()
			.nullable(),
		conciliado: z
			.boolean({
				error: zodTypeError({ invalidType: "O campo conciliado deve ser um boolean" }),
			})
			.describe("Indica se está conciliado")
			.optional()
			.nullable(),
		status: z
			.enum(["PENDENTE", "QUITADO", "CANCELADO", "RENEGOCIADO", "RECEBIDO_PARCIAL", "ATRASADO", "PERDIDO"], {
				error: zodTypeError({ invalidType: "O status deve ser uma string" }),
			})
			.describe("Status do evento financeiro")
			.optional()
			.nullable(),
		valor_pago: z
			.number({
				error: zodTypeError({ invalidType: "O valor pago deve ser um número" }),
			})
			.describe("Valor pago")
			.optional()
			.nullable(),
		perda: z
			.object({
				data: z
					.string({
						error: zodTypeError({ invalidType: "A data da perda deve ser uma string" }),
					})
					.describe("Data da perda")
					.optional()
					.nullable(),
				valor: z
					.number({
						error: zodTypeError({ invalidType: "O valor da perda deve ser um número" }),
					})
					.describe("Valor da perda")
					.optional()
					.nullable(),
			})
			.describe("Perda financeira")
			.optional()
			.nullable(),
		nao_pago: z
			.number({
				error: zodTypeError({ invalidType: "O valor não pago deve ser um número" }),
			})
			.describe("Valor não pago")
			.optional()
			.nullable(),
		data_vencimento: z
			.string({
				error: zodTypeError({ invalidType: "A data de vencimento deve ser uma string" }),
			})
			.describe("Data de vencimento")
			.optional()
			.nullable(),
		data_pagamento_previsto: z
			.string({
				error: zodTypeError({ invalidType: "A data de pagamento prevista deve ser uma string" }),
			})
			.describe("Data de pagamento prevista")
			.optional()
			.nullable(),
		descricao: z
			.string({
				error: zodTypeError({ invalidType: "A descrição deve ser uma string" }),
			})
			.describe("Descrição do evento")
			.optional()
			.nullable(),
		nota: z
			.string({
				error: zodTypeError({ invalidType: "A nota deve ser uma string" }),
			})
			.describe("Nota do evento")
			.optional()
			.nullable(),
		conta_financeira: z
			.object({
				id: z
					.string({
						error: zodTypeError({ invalidType: "O ID da conta financeira deve ser uma string" }),
					})
					.describe("Identificador único da conta financeira")
					.optional()
					.nullable(),
				banco: z
					.string({
						error: zodTypeError({ invalidType: "O banco deve ser uma string" }),
					})
					.describe("Instituição bancária")
					.optional()
					.nullable(),
				codigo_banco: z
					.number({
						error: zodTypeError({ invalidType: "O código do banco deve ser um número" }),
					})
					.describe("Código da instituição bancária")
					.optional()
					.nullable(),
				nome: z
					.string({
						error: zodTypeError({ invalidType: "O nome da conta financeira deve ser uma string" }),
					})
					.describe("Nome da conta financeira")
					.optional()
					.nullable(),
				ativo: z
					.boolean({
						error: zodTypeError({ invalidType: "O campo ativo deve ser um boolean" }),
					})
					.describe("Indica se a conta está ativa")
					.optional()
					.nullable(),
				tipo: z
					.string({
						error: zodTypeError({ invalidType: "O tipo da conta deve ser uma string" }),
					})
					.describe("Tipo da conta")
					.optional()
					.nullable(),
				conta_padrao: z
					.boolean({
						error: zodTypeError({ invalidType: "O campo conta_padrao deve ser um boolean" }),
					})
					.describe("Indica se é a conta padrão")
					.optional()
					.nullable(),
				possui_config_boleto_bancario: z
					.boolean({
						error: zodTypeError({ invalidType: "O campo possui_config_boleto_bancario deve ser um boolean" }),
					})
					.describe("Indica se possui configuração de boleto bancário")
					.optional()
					.nullable(),
				agencia: z
					.string({
						error: zodTypeError({ invalidType: "A agência deve ser uma string" }),
					})
					.describe("Agência da conta")
					.optional()
					.nullable(),
				numero: z
					.string({
						error: zodTypeError({ invalidType: "O número da conta deve ser uma string" }),
					})
					.describe("Número da conta")
					.optional()
					.nullable(),
			})
			.describe("Conta financeira")
			.optional()
			.nullable(),
		id_conta_financeira: z
			.string({
				error: zodTypeError({ invalidType: "O ID da conta financeira deve ser uma string" }),
			})
			.describe("ID da conta financeira")
			.optional()
			.nullable(),
		valor_composicao: z
			.object({
				multa: z
					.number({
						error: zodTypeError({ invalidType: "A multa deve ser um número" }),
					})
					.describe("Multa")
					.optional()
					.nullable(),
				juros: z
					.number({
						error: zodTypeError({ invalidType: "Os juros devem ser um número" }),
					})
					.describe("Juros")
					.optional()
					.nullable(),
				valor_bruto: z
					.number({
						error: zodTypeError({ invalidType: "O valor bruto deve ser um número" }),
					})
					.describe("Valor bruto")
					.optional()
					.nullable(),
				desconto: z
					.number({
						error: zodTypeError({ invalidType: "O desconto deve ser um número" }),
					})
					.describe("Desconto")
					.optional()
					.nullable(),
				taxa: z
					.number({
						error: zodTypeError({ invalidType: "A taxa deve ser um número" }),
					})
					.describe("Taxa")
					.optional()
					.nullable(),
				valor_liquido: z
					.number({
						error: zodTypeError({ invalidType: "O valor líquido deve ser um número" }),
					})
					.describe("Valor líquido")
					.optional()
					.nullable(),
			})
			.describe("Composição de valores")
			.optional()
			.nullable(),
		metodo_pagamento: z
			.string({
				error: zodTypeError({ invalidType: "O método de pagamento deve ser uma string" }),
			})
			.describe("Método de pagamento")
			.optional()
			.nullable(),
		nsu: z
			.string({
				error: zodTypeError({ invalidType: "O NSU deve ser uma string" }),
			})
			.describe("NSU")
			.optional()
			.nullable(),
		baixa_agendada: z
			.boolean({
				error: zodTypeError({ invalidType: "O campo baixa_agendada deve ser um boolean" }),
			})
			.describe("Baixa agendada")
			.optional()
			.nullable(),
		baixas: z
			.array(
				z.object({
					id: z
						.string({
							error: zodTypeError({ invalidType: "O ID da baixa deve ser uma string" }),
						})
						.describe("ID da baixa")
						.optional()
						.nullable(),
					versao: z
						.number({
							error: zodTypeError({ invalidType: "A versão da baixa deve ser um número" }),
						})
						.describe("Versão da baixa")
						.optional()
						.nullable(),
					data_pagamento: z
						.string({
							error: zodTypeError({ invalidType: "A data de pagamento deve ser uma string" }),
						})
						.describe("Data de pagamento")
						.optional()
						.nullable(),
					valor_composicao: z
						.object({
							multa: z.number().optional().nullable(),
							juros: z.number().optional().nullable(),
							valor_bruto: z.number().optional().nullable(),
							desconto: z.number().optional().nullable(),
							taxa: z.number().optional().nullable(),
							valor_liquido: z.number().optional().nullable(),
						})
						.describe("Composição de valores da baixa")
						.optional()
						.nullable(),
					conta_financeira: z
						.object({
							id: z.string().optional().nullable(),
							banco: z.string().optional().nullable(),
							codigo_banco: z.number().optional().nullable(),
							nome: z.string().optional().nullable(),
							ativo: z.boolean().optional().nullable(),
							tipo: z.string().optional().nullable(),
							conta_padrao: z.boolean().optional().nullable(),
							possui_config_boleto_bancario: z.boolean().optional().nullable(),
							agencia: z.string().optional().nullable(),
							numero: z.string().optional().nullable(),
						})
						.describe("Conta financeira da baixa")
						.optional()
						.nullable(),
					id_reconciliacao: z
						.string({
							error: zodTypeError({ invalidType: "O ID de conciliação deve ser uma string" }),
						})
						.describe("ID de conciliação")
						.optional()
						.nullable(),
					id_parcela: z
						.string({
							error: zodTypeError({ invalidType: "O ID da parcela deve ser uma string" }),
						})
						.describe("ID da parcela")
						.optional()
						.nullable(),
					id_solicitacao_cobranca: z
						.string({
							error: zodTypeError({ invalidType: "O ID da solicitação de cobrança deve ser uma string" }),
						})
						.describe("ID da solicitação de cobrança")
						.optional()
						.nullable(),
					observacao: z
						.string({
							error: zodTypeError({ invalidType: "A observação deve ser uma string" }),
						})
						.describe("Observação")
						.optional()
						.nullable(),
					metodo_pagamento: z
						.string({
							error: zodTypeError({ invalidType: "O método de pagamento deve ser uma string" }),
						})
						.describe("Método de pagamento")
						.optional()
						.nullable(),
					origem: z
						.string({
							error: zodTypeError({ invalidType: "A origem deve ser uma string" }),
						})
						.describe("Origem")
						.optional()
						.nullable(),
					id_recibo_digital: z
						.string({
							error: zodTypeError({ invalidType: "O ID do recibo digital deve ser uma string" }),
						})
						.describe("ID do recibo digital")
						.optional()
						.nullable(),
					tipo_evento_financeiro: z
						.enum(["RECEITA", "DESPESA"], {
							error: zodTypeError({ invalidType: "O tipo de evento financeiro deve ser uma string" }),
						})
						.describe("Tipo de evento financeiro")
						.optional()
						.nullable(),
					nsu: z
						.string({
							error: zodTypeError({ invalidType: "O NSU deve ser uma string" }),
						})
						.describe("NSU")
						.optional()
						.nullable(),
					id_referencia: z
						.string({
							error: zodTypeError({ invalidType: "O ID de referência deve ser uma string" }),
						})
						.describe("ID de referência")
						.optional()
						.nullable(),
					atualizado_em: z
						.string({
							error: zodTypeError({ invalidType: "A data de atualização deve ser uma string" }),
						})
						.describe("Atualizado em")
						.optional()
						.nullable(),
					anexos: z
						.array(
							z.object({
								id: z.string().optional().nullable(),
								versao: z.number().optional().nullable(),
								descricao: z.string().optional().nullable(),
								nome: z.string().optional().nullable(),
								url: z.string().optional().nullable(),
								tipo_conteudo: z.enum(["FILE", "URL"]).optional().nullable(),
								referencia: z.string().optional().nullable(),
								tipo_anexo: z.enum(["BOLETO_BANCARIO_RFB", "BOLETO_BANCARIO", "RECIBO", "FATURA", "OUTROS", "RECIBO_DIGITAL"]).optional().nullable(),
								id_parcela: z.string().optional().nullable(),
							}),
						)
						.describe("Anexos da baixa")
						.optional()
						.nullable(),
				}),
			)
			.describe("Baixas do evento")
			.optional()
			.nullable(),
		anexos: z
			.array(
				z.object({
					id: z.string().optional().nullable(),
					versao: z.number().optional().nullable(),
					descricao: z.string().optional().nullable(),
					nome: z.string().optional().nullable(),
					url: z.string().optional().nullable(),
					tipo_conteudo: z.enum(["FILE", "URL"]).optional().nullable(),
					referencia: z.string().optional().nullable(),
					tipo_anexo: z.enum(["BOLETO_BANCARIO_RFB", "BOLETO_BANCARIO", "RECIBO", "FATURA", "OUTROS", "RECIBO_DIGITAL"]).optional().nullable(),
					id_parcela: z.string().optional().nullable(),
				}),
			)
			.describe("Anexos da parcela")
			.optional()
			.nullable(),
		solicitacoes_cobrancas: z
			.array(
				z.object({
					id: z.string().optional().nullable(),
					versao: z.number().optional().nullable(),
					status_solicitacao_cobranca: z.string().optional().nullable(),
					valor_composicao: z
						.object({
							multa: z.number().optional().nullable(),
							juros: z.number().optional().nullable(),
							valor_bruto: z.number().optional().nullable(),
							desconto: z.number().optional().nullable(),
							taxa: z.number().optional().nullable(),
							valor_liquido: z.number().optional().nullable(),
						})
						.describe("Composição de valores da cobrança")
						.optional()
						.nullable(),
					data_vencimento: z.string().optional().nullable(),
					data_quitacao: z.string().optional().nullable(),
					tipo_solicitacao_cobranca: z.enum(["BOLETO", "LINK_PAGAMENTO", "BOLETO_REGISTRADO", "PIX_COBRANCA"]).optional().nullable(),
					id_cliente: z.string().optional().nullable(),
					id_referencia: z.string().optional().nullable(),
					url: z.string().optional().nullable(),
					detalhe_erro: z.string().optional().nullable(),
					conta_financeira: z
						.object({
							id: z.string().optional().nullable(),
							banco: z.string().optional().nullable(),
							codigo_banco: z.number().optional().nullable(),
							nome: z.string().optional().nullable(),
							ativo: z.boolean().optional().nullable(),
							tipo: z.string().optional().nullable(),
							conta_padrao: z.boolean().optional().nullable(),
							possui_config_boleto_bancario: z.boolean().optional().nullable(),
							agencia: z.string().optional().nullable(),
							numero: z.string().optional().nullable(),
						})
						.describe("Conta financeira da cobrança")
						.optional()
						.nullable(),
					notificacao_cobranca: z
						.object({
							id: z.string().optional().nullable(),
							solicitacao_cobranca_ids: z.array(z.string()).optional().nullable(),
							versao: z.number().optional().nullable(),
							enviado_em: z.string().optional().nullable(),
							aberto_em: z.string().optional().nullable(),
							itens_notificacao_cobranca: z.array(z.any()).optional().nullable(),
							assunto: z.string().optional().nullable(),
							corpo: z.string().optional().nullable(),
							respondido_para: z.string().optional().nullable(),
							agendado: z.boolean().optional().nullable(),
							auto_notificacao: z.boolean().optional().nullable(),
							envio_instantaneo: z.boolean().optional().nullable(),
						})
						.describe("Notificação de cobrança")
						.optional()
						.nullable(),
					confirmado_em: z.string().optional().nullable(),
					descricao: z.string().optional().nullable(),
					referencia_externa: z.string().optional().nullable(),
					recuperado: z.boolean().optional().nullable(),
					combinado: z.boolean().optional().nullable(),
					atributos_personalizados: z.string().optional().nullable(),
				}),
			)
			.describe("Solicitações de cobrança")
			.optional()
			.nullable(),
		id_ultima_solicitacao_pagamento: z.string().optional().nullable(),
		id_boleto_bancario_autorizado: z.string().optional().nullable(),
		fatura: z
			.object({
				numero: z.number().optional().nullable(),
				rps: z.number().optional().nullable(),
				tipo_fatura: z.enum(["NFE", "NFSE", "NFCE"]).optional().nullable(),
			})
			.describe("Fatura")
			.optional()
			.nullable(),
		data_alteracao: z
			.string({
				error: zodTypeError({ invalidType: "A data de alteração deve ser uma string" }),
			})
			.describe("Data de alteração da parcela")
			.optional()
			.nullable(),
		valor_total_liquido: z
			.number({
				error: zodTypeError({ invalidType: "O valor total líquido deve ser um número" }),
			})
			.describe("Valor total líquido")
			.optional()
			.nullable(),
		id_ultimo_solicitacao_cobranca: z.string().optional().nullable(),
		renegociacao: z
			.object({
				id: z.string().optional().nullable(),
				valor: z.number().optional().nullable(),
			})
			.describe("Renegociação")
			.optional()
			.nullable(),
	}),
);
export type TGetContaAzulFinancialEventV2ByIdOutput = z.infer<typeof GetContaAzulFinancialEventV2ByIdOutputSchema>;

export const GetContaAzulNextSaleNumberV2OutputSchema = z.number({
	error: zodTypeError({ required: "O número da venda é obrigatório", invalidType: "O número da venda deve ser um número" }),
});
export type TGetContaAzulNextSaleNumberV2Output = z.infer<typeof GetContaAzulNextSaleNumberV2OutputSchema>;

export const CreateCentroDeCustoV2InputSchema = z.object({
	codigo: z
		.string({
			error: zodTypeError({ invalidType: "O código deve ser uma string" }),
		})
		.describe("Código do centro de custo")
		.optional()
		.nullable(),
	nome: z
		.string({
			error: zodTypeError({ required: "O nome é obrigatório", invalidType: "O nome deve ser uma string" }),
		})
		.describe("Nome do centro de custo"),
});
export type TCreateCentroDeCustoV2Input = z.infer<typeof CreateCentroDeCustoV2InputSchema>;

export const CreateCentroDeCustoV2OutputSchema = z.object({
	id: z
		.string({
			error: zodTypeError({ required: "O ID é obrigatório", invalidType: "O ID deve ser uma string" }),
		})
		.describe("Identificador único do centro de custo"),
	codigo: z
		.string({
			error: zodTypeError({ invalidType: "O código deve ser uma string" }),
		})
		.describe("Código do centro de custo")
		.optional()
		.nullable(),
	nome: z
		.string({
			error: zodTypeError({ invalidType: "O nome deve ser uma string" }),
		})
		.describe("Nome do centro de custo")
		.optional()
		.nullable(),
	ativo: z
		.boolean({
			error: zodTypeError({ invalidType: "O campo ativo deve ser um boolean" }),
		})
		.describe("Indica se o centro de custo está ativo")
		.optional()
		.nullable(),
});
export type TCreateCentroDeCustoV2Output = z.infer<typeof CreateCentroDeCustoV2OutputSchema>;

export const SearchCentroDeCustoV2OutputSchema = z.object({
	items: z.array(
		z.object({
			id: z
				.string({
					error: zodTypeError({ invalidType: "O ID deve ser uma string" }),
				})
				.describe("Identificador único do centro de custo")
				.optional()
				.nullable(),
			codigo: z
				.string({
					error: zodTypeError({ invalidType: "O código deve ser uma string" }),
				})
				.describe("Código do centro de custo")
				.optional()
				.nullable(),
			nome: z
				.string({
					error: zodTypeError({ invalidType: "O nome deve ser uma string" }),
				})
				.describe("Nome do centro de custo")
				.optional()
				.nullable(),
			ativo: z
				.boolean({
					error: zodTypeError({ invalidType: "O campo ativo deve ser um boolean" }),
				})
				.describe("Indica se o centro de custo está ativo")
				.optional()
				.nullable(),
		}),
	),
	totalItems: z
		.number({
			error: zodTypeError({ invalidType: "O total de itens deve ser um número" }),
		})
		.describe("Total de itens encontrados")
		.optional()
		.nullable(),
});
export type TSearchCentroDeCustoV2Output = z.infer<typeof SearchCentroDeCustoV2OutputSchema>;

export const SearchContaAzulClientV2ByCpfCnpjOutputSchema = z.object({
	items: z.array(
		z.object({
			id: z
				.string({
					error: zodTypeError({ invalidType: "O ID da pessoa deve ser uma string" }),
				})
				.describe("ID da pessoa")
				.optional()
				.nullable(),
			id_legado: z
				.number({
					error: zodTypeError({ invalidType: "O ID legado deve ser um número" }),
				})
				.describe("ID legado da pessoa")
				.optional()
				.nullable(),
			nome: z
				.string({
					error: zodTypeError({ invalidType: "O nome deve ser uma string" }),
				})
				.describe("Nome da pessoa")
				.optional()
				.nullable(),
			documento: z
				.string({
					error: zodTypeError({ invalidType: "O documento deve ser uma string" }),
				})
				.describe("Documento da pessoa (CPF/CNPJ)")
				.optional()
				.nullable(),
			email: z
				.string({
					error: zodTypeError({ invalidType: "O email deve ser uma string" }),
				})
				.describe("Email da pessoa")
				.optional()
				.nullable(),
			telefone: z
				.string({
					error: zodTypeError({ invalidType: "O telefone deve ser uma string" }),
				})
				.describe("Telefone da pessoa")
				.optional()
				.nullable(),
			tipo_pessoa: z
				.string({
					error: zodTypeError({ invalidType: "O tipo de pessoa deve ser uma string" }),
				})
				.describe("Tipo de pessoa (Física, Jurídica ou Estrangeira)")
				.optional()
				.nullable(),
			ativo: z
				.boolean({
					error: zodTypeError({ invalidType: "O campo ativo deve ser um boolean" }),
				})
				.describe("Indica se a pessoa está ativa ou inativa")
				.optional()
				.nullable(),
			data_criacao: z
				.string({
					error: zodTypeError({ invalidType: "A data de criação deve ser uma string" }),
				})
				.describe("Data/hora de criação")
				.optional()
				.nullable(),
			data_alteracao: z
				.string({
					error: zodTypeError({ invalidType: "A data de alteração deve ser uma string" }),
				})
				.describe("Data/hora da última alteração")
				.optional()
				.nullable(),
			endereco: z
				.object({
					id: z.string().optional().nullable(),
					cep: z.string().optional().nullable(),
					logradouro: z.string().optional().nullable(),
					numero: z.string().optional().nullable(),
					bairro: z.string().optional().nullable(),
					cidade: z.string().optional().nullable(),
					estado: z.string().optional().nullable(),
					pais: z.string().optional().nullable(),
					complemento: z.string().optional().nullable(),
					id_cidade: z.number().optional().nullable(),
				})
				.describe("Endereço da pessoa")
				.optional()
				.nullable(),
			perfis: z.array(z.string()).describe("Perfis associados à pessoa").optional().nullable(),
			observacoes_gerais: z
				.string({
					error: zodTypeError({ invalidType: "As observações gerais devem ser uma string" }),
				})
				.describe("Observações gerais sobre a pessoa")
				.optional()
				.nullable(),
			uuid_legado: z
				.string({
					error: zodTypeError({ invalidType: "O UUID legado deve ser uma string" }),
				})
				.describe("UUID legado da pessoa")
				.optional()
				.nullable(),
		}),
	),
	totalItems: z
		.number({
			error: zodTypeError({ invalidType: "O total de itens deve ser um número" }),
		})
		.describe("Total de itens encontrados")
		.optional()
		.nullable(),
});
export type TSearchContaAzulClientV2ByCpfCnpjOutput = z.infer<typeof SearchContaAzulClientV2ByCpfCnpjOutputSchema>;

export const CreateContaAzulClientV2InputSchema = z.object({
	nome: z
		.string({
			error: zodTypeError({ required: "O nome do cliente é obrigatório", invalidType: "O nome do cliente deve ser uma string" }),
		})
		.describe("Nome do cliente"),
	email: z
		.string({
			error: zodTypeError({ invalidType: "O email deve ser uma string" }),
		})
		.describe("Email do cliente")
		.optional()
		.nullable(),
	telefone: z
		.string({
			error: zodTypeError({ invalidType: "O telefone deve ser uma string" }),
		})
		.describe("Telefone do cliente")
		.optional()
		.nullable(),
	documento: z
		.string({
			error: zodTypeError({ required: "O documento é obrigatório", invalidType: "O documento deve ser uma string" }),
		})
		.describe("CPF/CNPJ do cliente (sem máscara)"),
	tipo_pessoa: z
		.enum(["NATURAL", "LEGAL"], {
			error: zodTypeError({ required: "O tipo de pessoa é obrigatório", invalidType: "O tipo de pessoa deve ser NATURAL ou LEGAL" }),
		})
		.describe("Tipo de pessoa"),
	cep: z
		.string({
			error: zodTypeError({ invalidType: "O CEP deve ser uma string" }),
		})
		.describe("CEP do cliente")
		.optional()
		.nullable(),
	logradouro: z
		.string({
			error: zodTypeError({ invalidType: "O logradouro deve ser uma string" }),
		})
		.describe("Logradouro do cliente")
		.optional()
		.nullable(),
	numero: z
		.string({
			error: zodTypeError({ invalidType: "O número deve ser uma string" }),
		})
		.describe("Número do endereço")
		.optional()
		.nullable(),
	bairro: z
		.string({
			error: zodTypeError({ invalidType: "O bairro deve ser uma string" }),
		})
		.describe("Bairro do cliente")
		.optional()
		.nullable(),
});
export type TCreateContaAzulClientV2Input = z.infer<typeof CreateContaAzulClientV2InputSchema>;

export const CreateContaAzulClientV2OutputSchema = z.object({
	id: z
		.string({
			error: zodTypeError({ required: "O ID do cliente é obrigatório", invalidType: "O ID do cliente deve ser uma string" }),
		})
		.describe("ID do cliente criado"),
	nome: z
		.string({
			error: zodTypeError({ invalidType: "O nome deve ser uma string" }),
		})
		.describe("Nome do cliente")
		.optional()
		.nullable(),
	documento: z
		.string({
			error: zodTypeError({ invalidType: "O documento deve ser uma string" }),
		})
		.describe("Documento do cliente")
		.optional()
		.nullable(),
});
export type TCreateContaAzulClientV2Output = z.infer<typeof CreateContaAzulClientV2OutputSchema>;
