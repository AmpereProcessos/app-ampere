import { Callout, DetailsTable, EmailLayout, Paragraph, Strong } from "../components";

export type TContractRescindedEmailProps = {
	projeto: {
		id: string;
		codigo?: string | number | null;
		nomeContrato: string;
		tipoServico?: string | null;
	};
};

export function getContractRescindedEmailSubject({ projeto }: TContractRescindedEmailProps) {
	return `Rescisão de contrato · ${projeto.nomeContrato}`;
}

export default function ContractRescindedEmail({ projeto }: TContractRescindedEmailProps) {
	return (
		<EmailLayout preview={`O contrato de ${projeto.nomeContrato} foi marcado como rescindido.`} eyebrow="Contratos" title="Rescisão de contrato">
			<Paragraph>
				O projeto <Strong>{projeto.nomeContrato}</Strong> foi atualizado para <Strong>rescisão de contrato</Strong>.
			</Paragraph>
			<Callout tone="danger" label="Status do contrato">
				<Strong>Rescindido</Strong>
			</Callout>
			<DetailsTable
				title="Projeto"
				rows={[
					{ label: "Código", value: projeto.codigo },
					{ label: "Tipo de serviço", value: projeto.tipoServico },
					{ label: "ID do projeto", value: projeto.id },
				]}
			/>
		</EmailLayout>
	);
}

ContractRescindedEmail.PreviewProps = {
	projeto: {
		id: "6650f1c2a9b3e41d8c7f0a12",
		codigo: 1842,
		nomeContrato: "Maria Aparecida Souza",
		tipoServico: "SISTEMA FOTOVOLTAICO",
	},
} satisfies TContractRescindedEmailProps;
