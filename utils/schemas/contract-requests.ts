import { z } from "zod";
import { ProductItemSchema, ServiceItemSchema } from "./crm/kits.schema";
import { zodTypeError } from "@/lib/zod-errors";

const GeneralContractRequestSchema = z.object({
	idVendedor: z.string().optional().nullable(),
	nomeVendedor: z.string().optional(),
	avatarVendedor: z.string().optional().nullable(),
	telefoneVendedor: z.string(),
	nomeDoProjeto: z.string(),
	tipoDeServico: z.string(), // replace with the actual Zod schema for projectTypes
	nomeDoContrato: z.string(),
	telefone: z.string(),
	cpf_cnpj: z.string(),
	rg: z.string(),
	dataDeNascimento: z.string().nullable().optional(),
	cep: z.string(),
	cidade: z.string().nullable().optional(),
	uf: z.string().nullable(), // replace with the actual Zod schema for stateCities
	enderecoCobranca: z.string(),
	numeroResCobranca: z.string(),
	bairro: z.string(),
	pontoDeReferencia: z.string(),
	segmento: z.string().optional(), // replace with the actual Zod schema for customersNich
	formaAssinatura: z.string().optional(), // replace with the actual Zod schema for signMethods
	codigoSVB: z.string(),
	estadoCivil: z.string().nullable().optional(), // replace with the actual Zod schema for maritalStatus
	email: z.string(),
	profissao: z.string(),
	ondeTrabalha: z.string(),
	clienteAmpere: z.enum(["NÃO", "SIM"]).optional().nullable(),
	possuiDeficiencia: z.enum(["NÃO", "SIM"]),
	qualDeficiencia: z.string(),
	canalVenda: z.string().nullable().optional(), // replace with the actual Zod schema for customersAcquisitionChannels
	nomeIndicador: z.string(),
	telefoneIndicador: z.string(),
	comoChegouAoCliente: z.string(),
	nomeContatoJornadaUm: z.string(),
	telefoneContatoUm: z.string(),
	nomeContatoJornadaDois: z.string(),
	telefoneContatoDois: z.string(),
	cuidadosContatoJornada: z.string(),
	nomeTitularProjeto: z.string().optional(),
	cpf_cnpjTitularProjeto: z.string().optional(),
	tipoDoTitular: z.enum(["PESSOA FISICA", "PESSOA JURIDICA"]).nullable().optional(),
	tipoDaLigacao: z.enum(["NOVA", "EXISTENTE"]).nullable().optional(),
	tipoDaInstalacao: z.enum(["URBANO", "RURAL"]).nullable().optional(),
	homologacaoFastTrack: z.boolean().optional().nullable(),
	observacoesHomologacao: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para as observações da homologação." }) }).optional().nullable(),
	cepInstalacao: z.string(),
	enderecoInstalacao: z.string(),
	numeroResInstalacao: z.string().optional(),
	numeroInstalacao: z.string().optional(),
	bairroInstalacao: z.string(),
	cidadeInstalacao: z.string().nullable().optional(),
	ufInstalacao: z.string().nullable(), // replace with the actual Zod schema for stateCities
	pontoDeReferenciaInstalacao: z.string(),
	cepEntrega: z.string().optional().nullable(),
	ufEntrega: z.string().optional().nullable(),
	cidadeEntrega: z.string().optional().nullable(),
	bairroEntrega: z.string().optional().nullable(),
	enderecoEntrega: z.string().optional().nullable(),
	numeroResEntrega: z.string().optional().nullable(),
	pontoDeReferenciaEntrega: z.string().optional().nullable(),
	latitudeEntrega: z.string().optional().nullable(),
	longitudeEntrega: z.string().optional().nullable(),
	loginCemigAtende: z.string(),
	senhaCemigAtende: z.string(),
	latitude: z.string(),
	longitude: z.string(),
	potPico: z.number().optional(),
	geracaoPrevista: z.number().optional(),
	produtos: z.array(ProductItemSchema).optional().nullable(),
	servicos: z.array(ServiceItemSchema).optional().nullable(),
	topologia: z.preprocess((value) => value === "MICRO" ? "MICRO-INVERSOR" : value, z.enum(["INVERSOR", "MICRO-INVERSOR", "OTIMIZADOR"]).nullable().optional()),
	topologiaAnterior: z.preprocess((value) => value === "MICRO" ? "MICRO-INVERSOR" : value, z.enum(["INVERSOR", "MICRO-INVERSOR", "OTIMIZADOR"]).nullable().optional()),
	marcaInversor: z.string(),
	qtdeInversor: z.string(),
	potInversor: z.string(),
	marcaInversorAnterior: z.string().optional().nullable(),
	qtdeInversorAnterior: z.string().optional().nullable(),
	potInversorAnterior: z.string().optional().nullable(),
	marcaModulos: z.string(),
	qtdeModulos: z.union([z.string(), z.number()]),
	potModulos: z.string(),
	// Oem items
	marcaModulosOem: z.string().optional().nullable(),
	qtdeModulosOem: z.string().optional().nullable(),
	potModulosOem: z.string().optional().nullable(),
	marcaInversorOem: z.string().optional().nullable(),
	qtdeInversorOem: z.string().optional().nullable(),
	potInversorOem: z.string().optional().nullable(),

	marcaModulosAnterior: z.string().optional().nullable(),
	qtdeModulosAnterior: z.union([z.string(), z.number()]).optional().nullable(),
	potModulosAnterior: z.string().optional().nullable(),
	marcaBateria: z.string().optional().nullable(),
	qtdeBateria: z.union([z.string(), z.number()]).optional().nullable(),
	tipoBateria: z.string().optional().nullable(),
	capacidadeBateria: z.string().optional().nullable(),
	marcaControlador: z.string().optional().nullable(),
	qtdeControlador: z.union([z.string(), z.number()]).optional().nullable(),
	tipoControlador: z.string().optional().nullable(),
	correnteControlador: z.string().optional().nullable(),
	tipoEstrutura: z.string().nullable().optional(), // replace with the actual Zod schema for structureTypes
	materialEstrutura: z.string().nullable().optional(),
	estruturaAmpere: z.enum(["SIM", "NÃO"]),
	mudancaLocal: z.enum(["SIM", "NÃO"]).optional().nullable(),
	tipoDaTelha: z.string().optional().nullable(),
	respVisitaTecnica: z.string().optional().nullable(),
	previsaoValorDoKit: z.number().optional().nullable(),
	laudo: z.string().optional().nullable(),
	responsavelEstrutura: z.enum(["NÃO SE APLICA", "AMPERE", "CLIENTE"]),
	formaPagamentoEstrutura: z.string().nullable().optional(),
	valorEstrutura: z.number().nullable().optional(),
	possuiOeM: z.enum(["SIM", "NÃO"]),
	planoOeM: z.enum(["PLANO SOL +", "MANUTENÇÃO SIMPLES", "NÃO SE APLICA", "PLANO SOL"]),
	clienteSegurado: z.enum(["SIM", "NÃO"]),
	valorSeguro: z.number(),
	tempoSegurado: z.string(),
	formaPagamentoOeMOuSeguro: z.string(),
	valorOeMOuSeguro: z.number().nullable().optional(),
	tipoDoKit: z.enum(["NORMAL", "PROMO", "NÃO SE APLICA"]).optional().nullable(),
	regional: z.string().optional().nullable(),
	aumentoDeCarga: z.enum(["SIM", "NÃO"]).nullable().optional(),
	caixaConjugada: z.enum(["SIM", "NÃO"]).nullable().optional(),
	tipoDePadrao: z.string().nullable().optional(),
	aumentoDisjuntor: z.enum(["SIM", "NÃO"]).nullable().optional(),
	respTrocaPadrao: z.enum(["NÃO SE APLICA", "AMPERE", "CLIENTE"]).nullable().optional(),
	formaPagamentoPadrao: z.string().nullable().optional(),
	valorPadrao: z.number().nullable().optional(),
	/** PAYMENT INFORMATION */
	pagador: z.object({
		nome: z.string({ error: zodTypeError({ required: "Nome do pagador não informado.", invalidType: "Tipo não válido para o nome do pagador." }) }),
		cpfCnpj: z.string({
			error: zodTypeError({ required: "CPF ou CNPJ do pagador não informado.", invalidType: "Tipo não válido para o CPF ou CNPJ do pagador." }),
		}),
		telefone: z.string({ error: zodTypeError({ required: "Telefone do pagador não informado.", invalidType: "Tipo não válido para o telefone do pagador." }) }),
		email: z
			.string({ error: zodTypeError({ required: "Email do pagador não informado.", invalidType: "Tipo não válido para o email do pagador." }) })
			.optional()
			.nullable(),
		localizacao: z.object({
			cep: z
				.string({
					error: zodTypeError({ invalidType: "Tipo não válido para o CEP do pagador." }),
				})
				.optional()
				.nullable(),
			uf: z.string({
				error: zodTypeError({ required: "UF do pagador não informada.", invalidType: "Tipo não válido para a UF do pagador." }),
			}),
			cidade: z.string({
				error: zodTypeError({ required: "Cidade do pagador não informada.", invalidType: "Tipo não válido para a cidade do pagador." }),
			}),
			bairro: z
				.string({
					error: zodTypeError({ invalidType: "Tipo não válido para o bairro do pagador." }),
				})
				.optional()
				.nullable(),
			endereco: z
				.string({
					error: zodTypeError({ invalidType: "Tipo não válido para o endereço do pagador." }),
				})
				.optional()
				.nullable(),
			numeroOuIdentificador: z
				.string({
					error: zodTypeError({ invalidType: "Tipo não válido para o número ou identificador do pagador." }),
				})
				.optional()
				.nullable(),
			complemento: z
				.string({
					error: zodTypeError({ invalidType: "Tipo não válido para o complemento do endereço do pagador." }),
				})
				.optional()
				.nullable(),
		}),
	}),
	nomePagador: z.string(),
	contatoPagador: z.string(),
	necessidaInscricaoRural: z.enum(["SIM", "NÃO"]).nullable().optional(),
	inscriçãoRural: z.string(),
	cpf_cnpjNF: z.string(),
	localEntrega: z.string().nullable().optional(),
	entregaIgualCobranca: z.enum(["NÃO", "SIM", "NÃO SE APLICA"]).nullable().optional(),
	restricoesEntrega: z.string().nullable().optional(),
	valorContrato: z.number().nullable().optional(),
	origemRecurso: z.enum(["FINANCIAMENTO", "CAPITAL PRÓPRIO"]).nullable().optional(),
	numParcelas: z.number().nullable().optional(),
	valorParcela: z.number().nullable().optional(),
	credor: z.string().nullable().optional(), // replace with the actual Zod schema for creditors
	nomeGerente: z.string(),
	contatoGerente: z.string(),
	necessidadeNFAdiantada: z.enum(["SIM", "NÃO"]).nullable().optional(),
	necessidadeCodigoFiname: z.enum(["SIM", "NÃO"]).nullable().optional(),
	formaDePagamento: z.string().nullable().optional(),
	descricaoNegociacao: z.string(),
	possuiDistribuicao: z.enum(["SIM", "NÃO"]).nullable().optional(),
	realizarHomologacao: z.boolean().optional(),
	previsaoCustos: z.number().optional().nullable(),
	obsComercial: z.string().optional(),
	insider: z.string().optional().nullable(),
	distribuicoes: z.array(z.object({ numInstalacao: z.string(), excedente: z.number().optional() })),
	links: z
		.array(z.object({ title: z.string(), link: z.string(), format: z.string() }))
		.nullable()
		.optional(),
	linkDrive: z.string().optional().nullable(),
	nomeParceiro: z.string().optional().nullable(),
	idParceiro: z.string().optional().nullable(),
	idHomologacao: z.string().optional().nullable(),
	idVisitaTecnica: z.string().optional().nullable(),
	idProjetoCRM: z.string().optional().nullable(),
	idPropostaCRM: z.string().optional().nullable(),
	idProjetoApp: z.string().optional().nullable(),
	idOportunidade: z.string().optional().nullable(),
	aprovacao: z.boolean().optional().nullable(),
	confeccionado: z.boolean().optional().nullable(),
	dataAprovacao: z.string().datetime().optional().nullable(),
	dataSolicitacao: z.string().datetime(),
});

export type TContractRequest = z.infer<typeof GeneralContractRequestSchema>;

export type TContractRequestDTO = TContractRequest & { _id: string };
export type TContractRequestSimplified = Pick<
	TContractRequest,
	| "nomeDoContrato"
	| "codigoSVB"
	| "nomeVendedor"
	| "avatarVendedor"
	| "tipoDeServico"
	| "cidade"
	| "cidadeInstalacao"
	| "idVisitaTecnica"
	| "idProjetoCRM"
	| "idPropostaCRM"
	| "confeccionado"
	| "aprovacao"
	| "nomeParceiro"
	| "dataSolicitacao"
	| "dataAprovacao"
>;
export type TContractRequestSimplifiedDTO = TContractRequestSimplified & { _id: string };

export const ContractRequestSimplified = {
	nomeDoContrato: 1,
	codigoSVB: 1,
	nomeVendedor: 1,
	avatarVendedor: 1,
	tipoDeServico: 1,
	cidade: 1,
	cidadeInstalacao: 1,
	idVisitaTecnica: 1,
	idProjetoCRM: 1,
	idPropostaCRM: 1,
	confeccionado: 1,
	aprovacao: 1,
	nomeParceiro: 1,
	dataSolicitacao: 1,
	dataAprovacao: 1,
};
export const ContractRequestsQueryFiltersSchema = z.object({
	name: z.string({
		error: zodTypeError({ required: "Filtro de pesquisa por nome não informado.", invalidType: "Tipo não válido para o filtro de pesquisa por nome." }),
	}),
	cpfCnpj: z.string({
		error: zodTypeError({ required: "Filtro de pesquisa por CPF/CNPJ não informado.", invalidType: "Tipo não válido para o filtro de pesquisa por CPF/CNPJ." }),
	}),
	serviceTypes: z.array(z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o filtro de tipos de serviço." }) }), {
		error: zodTypeError({ required: "Lista de filtro por tipos de serviço não informada.", invalidType: "Tipo não válido para o filtro por tipos de serviço." }),
	}),
	ufs: z.array(z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o filtro de estados." }) }), {
		error: zodTypeError({ required: "Lista de filtro por estado não informada.", invalidType: "Tipo não válido para o filtro por estados." }),
	}),
	cities: z.array(z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o filtro de cidades." }) }), {
		error: zodTypeError({ required: "Lista de filtro por cidade não informada.", invalidType: "Tipo não válido para o filtro por cidade." }),
	}),
	pendingApproval: z.boolean({
		error: zodTypeError({ required: "Flag de filtro por aprovações pendentes não informado.", invalidType: "Tipo não válido para a flag de filtro por aprovações pendentes." }),
	}),
	pendingConfection: z.boolean({
		error: zodTypeError({ required: "Flag de filtro por confecções pendentes não informado.", invalidType: "Tipo não válido para a flag de filtro por confecções pendentes." }),
	}),
});
export type TContractRequestsQueryFilters = z.infer<typeof ContractRequestsQueryFiltersSchema>;
