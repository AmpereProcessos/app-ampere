import { DetailsTable, EmailLayout, Paragraph, PrimaryButton, Strong } from "../components";

export type TContractRequestApprovedEmailProps = {
	nomeContrato: string;
	formularioUrl: string;
	aprovadoPor?: string | null;
};

export function getContractRequestApprovedEmailSubject({ nomeContrato }: TContractRequestApprovedEmailProps) {
	return `Solicitação de contrato aprovada · ${nomeContrato}`;
}

export default function ContractRequestApprovedEmail({ nomeContrato, formularioUrl, aprovadoPor }: TContractRequestApprovedEmailProps) {
	return (
		<EmailLayout preview={`A solicitação de contrato de ${nomeContrato} foi aprovada.`} eyebrow="Comercial · Contratos" title="Solicitação de contrato aprovada">
			<Paragraph>
				A solicitação de contrato do cliente <Strong>{nomeContrato}</Strong> foi aprovada. O formulário completo está disponível no link
				abaixo.
			</Paragraph>
			<DetailsTable
				rows={[
					{ label: "Cliente", value: nomeContrato },
					{ label: "Aprovado por", value: aprovadoPor },
				]}
			/>
			<PrimaryButton href={formularioUrl}>Abrir formulário da solicitação</PrimaryButton>
		</EmailLayout>
	);
}

ContractRequestApprovedEmail.PreviewProps = {
	nomeContrato: "Construtora Horizonte Ltda.",
	formularioUrl: "https://app.ampereenergias.com.br/comercial/publicoFormulario/6650f1c2a9b3e41d8c7f0a12",
	aprovadoPor: "Ana Beatriz Costa",
} satisfies TContractRequestApprovedEmailProps;
