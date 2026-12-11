import { formatDecimalPlaces } from "@/utils/constants";
import { formatDateAsLocale } from "@/utils/methods/formatting";
import { getContractValue } from "@/utils/methods/util/projects";
import { getSoldProducts } from "@/utils/schemas/crm/kits.schema";
import type { TProject } from "@/utils/schemas/projects";
import { z } from "zod";
import { zodTypeError } from "@/lib/zod-errors";

export const ProjectExportablesSchema = z.object({
	qtde: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do identificador não informada", invalidType: "Necessidade de exportação do identificador não é um booleano" }),
	}),
	nomeDoContrato: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do nome do contrato não informada", invalidType: "Necessidade de exportação do nome do contrato não é um booleano" }),
	}),
	cpf_cnpj: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do CPF/CNPJ não informada", invalidType: "Necessidade de exportação do CPF/CNPJ não é um booleano" }),
	}),
	inscricaoRural: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da Inscrição Rural não informada", invalidType: "Necessidade de exportação da Inscrição Rural não é um booleano" }),
	}),
	tipoDeServico: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do tipo de serviço não informada", invalidType: "Necessidade de exportação do tipo de serviço não é um booleano" }),
	}),
	telefone: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do telefone não informada", invalidType: "Necessidade de exportação do telefone não é um booleano" }),
	}),
	email: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do email não informada", invalidType: "Necessidade de exportação do email não é um booleano" }),
	}),
	dataNascimento: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da data de nascimento não informada", invalidType: "Necessidade de exportação da data de nascimento não é um booleano" }),
	}),
	canalVenda: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do canal de venda não informada", invalidType: "Necessidade de exportação do canal de venda não é um booleano" }),
	}),
	codigoSVB: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do código CRM não informada", invalidType: "Necessidade de exportação do código CRM não é um booleano" }),
	}),
	"vendedor.nome": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do vendedor não informada", invalidType: "Necessidade de exportação do vendedor não é um booleano" }),
	}),
	insider: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do insider não informada", invalidType: "Necessidade de exportação do insider não é um booleano" }),
	}),
	nps: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do NPS não informada", invalidType: "Necessidade de exportação do NPS não é um booleano" }),
	}),
	cep: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do CEP não informada", invalidType: "Necessidade de exportação do CEP não é um booleano" }),
	}),
	uf: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do estado não informada", invalidType: "Necessidade de exportação do estado não é um booleano" }),
	}),
	cidade: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da cidade não informada", invalidType: "Necessidade de exportação da cidade não é um booleano" }),
	}),
	bairro: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do bairro não informada", invalidType: "Necessidade de exportação do bairro não é um booleano" }),
	}),
	logradouro: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do logradouro não informada", invalidType: "Necessidade de exportação do logradouro não é um booleano" }),
	}),
	numeroResidencia: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do número da residência não informada", invalidType: "Necessidade de exportação do número da residência não é um booleano" }),
	}),
	latitude: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da latitude não informada", invalidType: "Necessidade de exportação da latitude não é um booleano" }),
	}),
	longitude: z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da longitude não informada", invalidType: "Necessidade de exportação da longitude não é um booleano" }),
	}),
	"pagamento.forma": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da forma de pagamento não informada", invalidType: "Necessidade de exportação da forma de pagamento não é um booleano" }),
	}),
	"pagamento.credor": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do credor não informada", invalidType: "Necessidade de exportação do credor não é um booleano" }),
	}),
	"pagamento.pagador": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do pagador não informada", invalidType: "Necessidade de exportação do pagador não é um booleano" }),
	}),
	"pagamento.contatoPagador": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do contato do pagador não informada", invalidType: "Necessidade de exportação do contato do pagador não é um booleano" }),
	}),
	"pagamento.cpf_cnpjPagador": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do CPF/CNPJ do pagador não informada", invalidType: "Necessidade de exportação do CPF/CNPJ do pagador não é um booleano" }),
	}),
	"contrato.status": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do status do contrato não informada.", invalidType: "Necessidade de exportação do status do contrato não é um booleano." }),
	}),
	"sistema.potPico": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da potência pico não informada.", invalidType: "Necessidade de exportação da potência pico não é um booleano." }),
	}),
	"contrato.dataAssinatura": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da data de assinatura não informada.", invalidType: "Necessidade de exportação da data de assinatura não é um booleano." }),
	}),
	"homologacao.status": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do status da homologação não informada.", invalidType: "Necessidade de exportação do status da homologação não é um booleano." }),
	}),
	"homologacao.acesso.dataResposta": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da data de resposta da homologação não informada.", invalidType: "Necessidade de exportação da data de resposta da homologação não é um booleano." }),
	}),
	"homologacao.vistoria.dataEfetivacao": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da data de efetivação da vistoria não informada.", invalidType: "Necessidade de exportação da data de efetivação da vistoria não é um booleano." }),
	}),
	"compra.dataLiberacao": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da data de liberação para compra não informada.", invalidType: "Necessidade de exportação da data de liberação para compra não é um booleano." }),
	}),
	"compra.dataPedido": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da data de pedido para compra não informada.", invalidType: "Necessidade de exportação da data de pedido para compra não é um booleano." }),
	}),
	"compra.dataEntrega": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da data de entrega para compra não informada.", invalidType: "Necessidade de exportação da data de entrega para compra não é um booleano." }),
	}),
	"compra.dataPagamento": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da data de pagamento para compra não informada.", invalidType: "Necessidade de exportação da data de pagamento para compra não é um booleano." }),
	}),
	"compra.dataPagamentoEquipamentos": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da data de pagamento para equipamentos não informada.", invalidType: "Necessidade de exportação da data de pagamento para equipamentos não é um booleano." }),
	}),
	"obra.statusDaObra": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação do status da obra não informada.", invalidType: "Necessidade de exportação do status da obra não é um booleano." }),
	}),
	"obra.responsaveis": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da equipe responsável pela obra não informada.", invalidType: "Necessidade de exportação da equipe responsável pela obra não é um booleano." }),
	}),
	"obra.entrada": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da data de entrada da obra não informada.", invalidType: "Necessidade de exportação da data de entrada da obra não é um booleano." }),
	}),
	"obra.saida": z.boolean({
		error: zodTypeError({ required: "Necessidade de exportação da data de saída da obra não informada.", invalidType: "Necessidade de exportação da data de saída da obra não é um booleano." }),
	}),
});

export type TProjectExportables = z.infer<typeof ProjectExportablesSchema>;

type TProjectExportableFieldsConfig = Record<
	keyof TProjectExportables,
	{
		label: string;
		formattingFunction: (value: any) => string;
	}
>;
export const ProjectExportableFieldsConfig: TProjectExportableFieldsConfig = {
	qtde: {
		label: "QTDE",
		formattingFunction: (value: TProject["qtde"]) => value?.toString() ?? "",
	},
	nomeDoContrato: {
		label: "NOME DO CONTRATO",
		formattingFunction: (value: TProject["nomeDoContrato"]) => value ?? "",
	},
	cpf_cnpj: {
		label: "CPF/CNPJ",
		formattingFunction: (value: TProject["cpf_cnpj"]) => value?.toString() ?? "",
	},
	inscricaoRural: {
		label: "INSCRIÇÃO RURAL",
		formattingFunction: (value: TProject["inscricaoRural"]) => value ?? "",
	},
	tipoDeServico: {
		label: "TIPO DE SERVIÇO",
		formattingFunction: (value: TProject["tipoDeServico"]) => value ?? "",
	},
	telefone: {
		label: "TELEFONE",
		formattingFunction: (value: TProject["telefone"]) => value ?? "",
	},
	email: {
		label: "EMAIL",
		formattingFunction: (value: TProject["email"]) => value ?? "",
	},
	dataNascimento: {
		label: "DATA DE NASCIMENTO",
		formattingFunction: (value: TProject["dataNascimento"]) => (value ? formatDateAsLocale(value) || "" : ""),
	},
	canalVenda: {
		label: "CANAL DE VENDA",
		formattingFunction: (value: TProject["canalVenda"]) => value ?? "",
	},
	codigoSVB: {
		label: "CÓDIGO CRM",
		formattingFunction: (value: TProject["codigoSVB"]) => value?.toString() ?? "",
	},
	"vendedor.nome": {
		label: "VENDEDOR",
		formattingFunction: (value: TProject["vendedor"]["nome"]) => value ?? "",
	},
	insider: {
		label: "INSIDER",
		formattingFunction: (value: TProject["insider"]) => value ?? "",
	},
	nps: {
		label: "NPS",
		formattingFunction: (value: TProject["nps"]) => value?.toString() ?? "",
	},
	cep: {
		label: "CEP",
		formattingFunction: (value: TProject["cep"]) => value?.toString() ?? "",
	},
	uf: {
		label: "UF",
		formattingFunction: (value: TProject["uf"]) => value ?? "",
	},
	cidade: {
		label: "CIDADE",
		formattingFunction: (value: TProject["cidade"]) => value ?? "",
	},
	bairro: {
		label: "BAIRRO",
		formattingFunction: (value: TProject["bairro"]) => value ?? "",
	},
	logradouro: {
		label: "LOGRADOURO",
		formattingFunction: (value: TProject["logradouro"]) => value ?? "",
	},
	numeroResidencia: {
		label: "NÚMERO",
		formattingFunction: (value: TProject["numeroResidencia"]) => value?.toString() ?? "",
	},
	latitude: {
		label: "LATITUDE",
		formattingFunction: (value: TProject["latitude"]) => value?.toString() ?? "",
	},
	longitude: {
		label: "LONGITUDE",
		formattingFunction: (value: TProject["longitude"]) => value?.toString() ?? "",
	},
	"pagamento.forma": {
		label: "FORMA DE PAGAMENTO",
		formattingFunction: (value: TProject["pagamento"]["forma"]) => value ?? "",
	},
	"pagamento.credor": {
		label: "CREDOR",
		formattingFunction: (value: TProject["pagamento"]["credor"]) => value ?? "",
	},
	"pagamento.pagador": {
		label: "PAGADOR",
		formattingFunction: (value: TProject["pagamento"]["pagador"]) => value?.nome ?? "",
	},
	"pagamento.contatoPagador": {
		label: "CONTATO DO PAGADOR",
		formattingFunction: (value: TProject["pagamento"]["contatoPagador"]) => value ?? "",
	},
	"pagamento.cpf_cnpjPagador": {
		label: "CPF/CNPJ DO PAGADOR",
		formattingFunction: (value: TProject["pagamento"]["cpf_cnpjPagador"]) => value?.toString() ?? "",
	},
	"contrato.status": {
		label: "STATUS DO CONTRATO",
		formattingFunction: (value: TProject["contrato"]["status"]) => value ?? "",
	},
	"sistema.potPico": {
		label: "POTÊNCIA PICO",
		formattingFunction: (value: TProject["sistema"]["potPico"]) => value?.toString() ?? "",
	},
	"contrato.dataAssinatura": {
		label: "DATA DE ASSINATURA",
		formattingFunction: (value: TProject["contrato"]["dataAssinatura"]) => (value ? formatDateAsLocale(value) || "" : ""),
	},
	"homologacao.status": {
		label: "STATUS DA HOMOLOGAÇÃO",
		formattingFunction: (value: TProject["homologacao"]["status"]) => value ?? "",
	},
	"homologacao.acesso.dataResposta": {
		label: "DATA DE RESPOSTA DA HOMOLOGAÇÃO",
		formattingFunction: (value: TProject["homologacao"]["acesso"]["dataResposta"]) => (value ? formatDateAsLocale(value) || "" : ""),
	},
	"homologacao.vistoria.dataEfetivacao": {
		label: "DATA DE EFETIVAÇÃO DA VISTORIA",
		formattingFunction: (value: TProject["homologacao"]["vistoria"]["dataEfetivacao"]) => (value ? formatDateAsLocale(value) || "" : ""),
	},
	"compra.dataLiberacao": {
		label: "DATA DE LIBERAÇÃO PARA COMPRA",
		formattingFunction: (value: TProject["compra"]["dataLiberacao"]) => (value ? formatDateAsLocale(value) || "" : ""),
	},
	"compra.dataPedido": {
		label: "DATA DE PEDIDO PARA COMPRA",
		formattingFunction: (value: TProject["compra"]["dataPedido"]) => (value ? formatDateAsLocale(value) || "" : ""),
	},
	"compra.dataEntrega": {
		label: "DATA DE ENTREGA PARA COMPRA",
		formattingFunction: (value: TProject["compra"]["dataEntrega"]) => (value ? formatDateAsLocale(value) || "" : ""),
	},
	"compra.dataPagamento": {
		label: "DATA DE PAGAMENTO PARA COMPRA",
		formattingFunction: (value: TProject["compra"]["dataPagamento"]) => (value ? formatDateAsLocale(value) || "" : ""),
	},
	"compra.dataPagamentoEquipamentos": {
		label: "DATA DE PAGAMENTO PARA EQUIPAMENTOS",
		formattingFunction: (value: TProject["compra"]["dataPagamentoEquipamentos"]) => (value ? formatDateAsLocale(value) || "" : ""),
	},
	"obra.statusDaObra": {
		label: "STATUS DA OBRA",
		formattingFunction: (value: TProject["obra"]["statusDaObra"]) => value ?? "",
	},
	"obra.responsaveis": {
		label: "EQUIPE RESPONSÁVEL PELA OBRA",
		formattingFunction: (value: TProject["obra"]["responsaveis"]) => value?.map((responsible) => responsible.nome).join(", ") ?? "",
	},
	"obra.entrada": {
		label: "DATA DE ENTRADA DA OBRA",
		formattingFunction: (value: TProject["obra"]["entrada"]) => (value ? formatDateAsLocale(value) || "" : ""),
	},
	"obra.saida": {
		label: "DATA DE SAÍDA DA OBRA",
		formattingFunction: (value: TProject["obra"]["saida"]) => (value ? formatDateAsLocale(value) || "" : ""),
	},
};

type TGetProjectExportFormattedParams = {
	projects: Partial<TProject>[];
	exportablesDefinition: TProjectExportables;
	computed: TGetProjectsExportRoutePayload["computed"];
};

export function getProjectExportFormatted({ projects, exportablesDefinition, computed }: TGetProjectExportFormattedParams) {
	const formattedProjects = projects.map((project) => {
		const formattedProject: Record<string, string> = {};

		// Iterate through each exportable field
		for (const [field, shouldExport] of Object.entries(exportablesDefinition)) {
			if (!shouldExport) continue;

			// Get the formatting function for this field
			const fieldConfig = ProjectExportableFieldsConfig[field as keyof typeof ProjectExportableFieldsConfig];
			if (!fieldConfig) continue;

			// Handle nested fields (e.g., "vendedor.nome", "contrato.status")
			const fieldParts = field.split(".");
			let value: any = project;

			// Navigate through nested objects
			for (const part of fieldParts) {
				if (value === undefined || value === null) break;
				value = value[part];
			}

			// Format the value using the field's formatting function
			formattedProject[fieldConfig.label] = fieldConfig.formattingFunction(value);
		}

		if (computed.valorTotalContrato) {
			const totalContractValue = getContractValue({
				projectValue: project.sistema?.valorProjeto || 0,
				paValue: project.padrao?.valor || 0,
				structureValue: project.estruturaPersonalizada?.valor || 0,
				oemValue: project.oem?.valor || 0,
				insuranceValue: project.seguro?.valor || 0,
			});
			formattedProject["VALOR TOTAL DO CONTRATO"] = totalContractValue.toString();
		}
		const soldProducts = getSoldProducts(project.produtos ?? []);
		if (computed.qtdeModulos) {
			const totalModulesQty = soldProducts.reduce((acc, product) => (product.categoria === "MÓDULO" ? acc + product.qtde : acc), 0);
			formattedProject["QTDE DE MÓDULOS"] = formatDecimalPlaces(totalModulesQty);
		}
		if (computed.potenciaTotalModulos) {
			const totalModulesPower = soldProducts.reduce(
				(acc, product) => (product.categoria === "MÓDULO" ? acc + product.qtde * (product.potencia || 0) : acc),
				0,
			);
			formattedProject["POTÊNCIA TOTAL DOS MÓDULOS"] = formatDecimalPlaces(totalModulesPower / 1000);
		}
		if (computed.qtdeInversores) {
			const totalInversoresQty = soldProducts.reduce((acc, product) => (product.categoria === "INVERSOR" ? acc + product.qtde : acc), 0);
			formattedProject["QTDE DE INVERSORES"] = formatDecimalPlaces(totalInversoresQty);
		}

		if (computed.potenciaTotalInversores) {
			const totalInversoresPower = soldProducts.reduce(
				(acc, product) => (product.categoria === "INVERSOR" ? acc + product.qtde * (product.potencia || 0) : acc),
				0,
			);
			formattedProject["POTÊNCIA TOTAL DOS INVERSORES"] = formatDecimalPlaces(totalInversoresPower / 1000);
		}

		return formattedProject;
	});

	return formattedProjects;
}

export const GetProjectsExportRoutePayloadSchema = z.object({
	filters: z.object({
		contractNamesearch: z.string({ error: zodTypeError({ required: "Filtro de nome não informado", invalidType: "Filtro de nome não é uma string" }) }),
		neighborhoodSearch: z.string({ error: zodTypeError({ required: "Filtro de bairro não informado", invalidType: "Filtro de bairro não é uma string" }) }),
		streetSearch: z.string({ error: zodTypeError({ required: "Filtro de logradouro não informado", invalidType: "Filtro de logradouro não é uma string" }) }),
		contractStatus: z.array(
			z.string({ error: zodTypeError({ required: "Status do contrato não informado", invalidType: "Status do contrato não é uma string" }) }),
		),
		serviceType: z.array(z.string({ error: zodTypeError({ required: "Tipo de serviço não informado", invalidType: "Tipo de serviço não é uma string" }) })),
		sellers: z.array(z.string({ error: zodTypeError({ required: "Vendedor não informado", invalidType: "Vendedor não é uma string" }) })),
		insiders: z.array(z.string({ error: zodTypeError({ required: "Insider não informado", invalidType: "Insider não é uma string" }) })),
		cities: z.array(z.string({ error: zodTypeError({ required: "Cidade não informada", invalidType: "Cidade não é uma string" }) })),
		states: z.array(z.string({ error: zodTypeError({ required: "Estado não informado", invalidType: "Estado não é uma string" }) })),
		period: z.object({
			field: z
				.string({ error: zodTypeError({ required: "Campo de período não informado", invalidType: "Campo de período não é uma string" }) })
				.optional()
				.nullable(),
			after: z.string({ error: zodTypeError({ required: "Data de início não informada", invalidType: "Data de início não é uma string" }) }).optional().nullable(),
			before: z.string({ error: zodTypeError({ required: "Data de fim não informada", invalidType: "Data de fim não é uma string" }) }).optional().nullable(),
		}),
	}),
	projection: ProjectExportablesSchema,
	computed: z.object({
		valorTotalContrato: z.boolean({
			error: zodTypeError({ required: "Necessidade de exportação do valor total do contrato não informada", invalidType: "Necessidade de exportação do valor total do contrato não é um booleano" }),
		}),
		qtdeModulos: z.boolean({
			error: zodTypeError({ required: "Necessidade de exportação da quantidade de módulos não informada", invalidType: "Necessidade de exportação da quantidade de módulos não é um booleano" }),
		}),
		potenciaTotalModulos: z.boolean({
			error: zodTypeError({ required: "Necessidade de exportação da potência total dos módulos não informada", invalidType: "Necessidade de exportação da potência total dos módulos não é um booleano" }),
		}),
		qtdeInversores: z.boolean({
			error: zodTypeError({ required: "Necessidade de exportação da quantidade de inversores não informada", invalidType: "Necessidade de exportação da quantidade de inversores não é um booleano" }),
		}),
		potenciaTotalInversores: z.boolean({
			error: zodTypeError({ required: "Necessidade de exportação da potência total dos inversores não informada", invalidType: "Necessidade de exportação da potência total dos inversores não é um booleano" }),
		}),
	}),
});

export type TGetProjectsExportRoutePayload = z.infer<typeof GetProjectsExportRoutePayloadSchema>;

export function getProjectProjection(projection: TProjectExportables): Record<string, 1> {
	const mongoProjection: Record<string, 1> = {};

	for (const [field, shouldInclude] of Object.entries(projection)) {
		if (shouldInclude) {
			mongoProjection[field] = 1;
		}
	}

	return mongoProjection;
}
