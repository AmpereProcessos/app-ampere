import { Callout, DetailsTable, EmailLayout, Paragraph, Strong } from "../components";
import { formatEmailCurrency, formatEmailDate, joinPresent } from "../format";

export type TContractSignedEmailProps = {
	projeto: {
		id: string;
		codigo?: string | number | null;
		nomeContrato: string;
		tipoServico?: string | null;
		dataAssinatura?: string | null;
		valorContrato: number;
		formaPagamento?: string | null;
		vendedor?: string | null;
	};
	cliente: {
		email?: string | null;
		cpfCnpj?: string | number | null;
		telefone?: string | null;
		logradouro?: string | null;
		numero?: string | number | null;
		bairro?: string | null;
		cidade?: string | null;
		uf?: string | null;
		cep?: string | number | null;
	};
};

export function getContractSignedEmailSubject({ projeto }: TContractSignedEmailProps) {
	return `Novo contrato assinado · ${projeto.nomeContrato}`;
}

export default function ContractSignedEmail({ projeto, cliente }: TContractSignedEmailProps) {
	const endereco = joinPresent([joinPresent([cliente.logradouro, cliente.numero], ", "), cliente.bairro], " · ");
	const cidade = joinPresent([cliente.cidade, cliente.uf], "/");
	return (
		<EmailLayout
			preview={`${projeto.nomeContrato} assinou o contrato de ${projeto.tipoServico ?? "serviço"} (${formatEmailCurrency(projeto.valorContrato)}).`}
			eyebrow="Contratos"
			title="Novo contrato assinado"
		>
			<Paragraph>
				O projeto <Strong>{projeto.nomeContrato}</Strong> foi marcado como <Strong>assinado</Strong>. Confira os dados abaixo para dar
				sequência ao faturamento.
			</Paragraph>
			<Callout tone="success" label="Valor do contrato">
				<Strong>{formatEmailCurrency(projeto.valorContrato)}</Strong>
				{projeto.formaPagamento ? ` · ${projeto.formaPagamento}` : null}
			</Callout>
			<DetailsTable
				title="Projeto"
				rows={[
					{ label: "Código", value: projeto.codigo },
					{ label: "Tipo de serviço", value: projeto.tipoServico },
					{ label: "Data de assinatura", value: formatEmailDate(projeto.dataAssinatura) },
					{ label: "Vendedor", value: projeto.vendedor },
					{ label: "ID do projeto", value: projeto.id },
				]}
			/>
			<DetailsTable
				title="Cliente"
				rows={[
					{ label: "CPF/CNPJ", value: cliente.cpfCnpj },
					{ label: "E-mail", value: cliente.email },
					{ label: "Telefone", value: cliente.telefone },
					{ label: "Endereço", value: endereco },
					{ label: "Cidade", value: cidade },
					{ label: "CEP", value: cliente.cep },
				]}
			/>
		</EmailLayout>
	);
}

ContractSignedEmail.PreviewProps = {
	projeto: {
		id: "6650f1c2a9b3e41d8c7f0a12",
		codigo: 1842,
		nomeContrato: "Maria Aparecida Souza",
		tipoServico: "SISTEMA FOTOVOLTAICO",
		dataAssinatura: "2026-12-10T12:00:00.000Z",
		valorContrato: 38750.9,
		formaPagamento: "FINANCIAMENTO",
		vendedor: "Rafael Lima",
	},
	cliente: {
		email: "maria.souza@email.com",
		cpfCnpj: "123.456.789-00",
		telefone: "(34) 99876-5432",
		logradouro: "Rua das Palmeiras",
		numero: 245,
		bairro: "Jardim Europa",
		cidade: "Uberlândia",
		uf: "MG",
		cep: "38400-000",
	},
} satisfies TContractSignedEmailProps;
