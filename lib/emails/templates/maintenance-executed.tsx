import { Callout, DetailsTable, EmailLayout, Paragraph, Strong } from "../components";
import { formatEmailDate } from "../format";

export type TMaintenanceExecutedEmailProps = {
	nomeContrato: string;
	dataManutencao: string;
	plano?: string | null;
};

export function getMaintenanceExecutedEmailSubject({ nomeContrato }: TMaintenanceExecutedEmailProps) {
	return `Manutenção executada · ${nomeContrato}`;
}

export default function MaintenanceExecutedEmail({ nomeContrato, dataManutencao, plano }: TMaintenanceExecutedEmailProps) {
	const date = formatEmailDate(dataManutencao);
	return (
		<EmailLayout preview={`Manutenção de ${nomeContrato} executada em ${date}.`} eyebrow="O&M · Manutenção preventiva" title="Manutenção executada">
			<Paragraph>
				Nossa equipe executou a manutenção preventiva do cliente <Strong>{nomeContrato}</Strong>, que possui plano de O&amp;M ativo.
			</Paragraph>
			<Callout tone="success" label="Data de execução">
				<Strong>{date}</Strong>
			</Callout>
			<DetailsTable
				rows={[
					{ label: "Cliente", value: nomeContrato },
					{ label: "Plano de O&M", value: plano },
				]}
			/>
		</EmailLayout>
	);
}

MaintenanceExecutedEmail.PreviewProps = {
	nomeContrato: "Fazenda Santa Helena",
	dataManutencao: "2026-12-08T00:00:00.000Z",
	plano: "MANUTENÇÃO SIMPLES",
} satisfies TMaintenanceExecutedEmailProps;
