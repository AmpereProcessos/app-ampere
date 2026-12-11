import { Callout, DetailsTable, EmailLayout, Paragraph, Strong } from "../components";
import { formatEmailDate } from "../format";

export type TMeterChangeEmailProps = {
	nomeContrato: string;
	dataTroca: string;
};

export function getMeterChangeEmailSubject({ nomeContrato }: TMeterChangeEmailProps) {
	return `Troca de medidor · ${nomeContrato}`;
}

export default function MeterChangeEmail({ nomeContrato, dataTroca }: TMeterChangeEmailProps) {
	const date = formatEmailDate(dataTroca);
	return (
		<EmailLayout preview={`Troca de medidor de ${nomeContrato} notificada em ${date}.`} eyebrow="Engenharia · Homologação" title="Troca de medidor notificada">
			<Paragraph>
				A troca do medidor do cliente <Strong>{nomeContrato}</Strong> foi registrada no app pela equipe de engenharia.
			</Paragraph>
			<Callout tone="info" label="Data da troca">
				<Strong>{date}</Strong>
			</Callout>
			<DetailsTable
				rows={[
					{ label: "Cliente", value: nomeContrato },
					{ label: "Etapa", value: "Vistoria e troca de medidor" },
				]}
			/>
		</EmailLayout>
	);
}

MeterChangeEmail.PreviewProps = {
	nomeContrato: "João Pedro Martins",
	dataTroca: "2026-12-09T00:00:00.000Z",
} satisfies TMeterChangeEmailProps;
