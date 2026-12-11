import { Callout, DetailsTable, EmailLayout, Paragraph, Strong } from "../components";
import { formatEmailKilometers } from "../format";

export type TVehicleReviewAlertEmailProps = {
	veiculo: { nome: string; identificador: string };
	kmAtual: number;
	kmProximaRevisao: number;
};

function getReviewUrgency(kmRestantes: number) {
	if (kmRestantes <= 0)
		return { tone: "danger" as const, label: "Revisão em atraso", message: `A revisão passou do limite em ${formatEmailKilometers(Math.abs(kmRestantes))}.` };
	if (kmRestantes <= 100)
		return { tone: "danger" as const, label: "Revisão iminente", message: `Faltam ${formatEmailKilometers(kmRestantes)} para a revisão.` };
	return { tone: "attention" as const, label: "Revisão próxima", message: `Faltam ${formatEmailKilometers(kmRestantes)} para a revisão.` };
}

export function getVehicleReviewAlertEmailSubject({ veiculo, kmAtual, kmProximaRevisao }: TVehicleReviewAlertEmailProps) {
	const kmRestantes = kmProximaRevisao - kmAtual;
	return kmRestantes <= 0 ? `Revisão em atraso · ${veiculo.identificador}` : `Revisão em ${formatEmailKilometers(kmRestantes)} · ${veiculo.identificador}`;
}

export default function VehicleReviewAlertEmail({ veiculo, kmAtual, kmProximaRevisao }: TVehicleReviewAlertEmailProps) {
	const kmRestantes = kmProximaRevisao - kmAtual;
	const urgency = getReviewUrgency(kmRestantes);
	return (
		<EmailLayout preview={`${veiculo.nome} (${veiculo.identificador}): ${urgency.message}`} eyebrow="Frota · Revisão de veículo" title={`${urgency.label}: ${veiculo.identificador}`}>
			<Paragraph>
				{kmRestantes <= 0 ? (
					<>
						O último uso registrado do veículo <Strong>{veiculo.nome}</Strong> ultrapassou a quilometragem da próxima revisão. Agende a revisão
						o quanto antes.
					</>
				) : (
					<>
						O último uso registrado do veículo <Strong>{veiculo.nome}</Strong> deixou a quilometragem próxima da próxima revisão. Agende a
						revisão para manter o veículo disponível.
					</>
				)}
			</Paragraph>
			<Callout tone={urgency.tone} label={urgency.label}>
				{urgency.message}
			</Callout>
			<DetailsTable
				title="Veículo"
				rows={[
					{ label: "Veículo", value: veiculo.nome },
					{ label: "Identificador", value: veiculo.identificador },
					{ label: "Quilometragem atual", value: formatEmailKilometers(kmAtual) },
					{ label: "Próxima revisão", value: formatEmailKilometers(kmProximaRevisao) },
					{ label: kmRestantes <= 0 ? "Excedido" : "Restante", value: formatEmailKilometers(Math.abs(kmRestantes)) },
				]}
			/>
		</EmailLayout>
	);
}

VehicleReviewAlertEmail.PreviewProps = {
	veiculo: { nome: "Fiat Strada Freedom 1.3", identificador: "RTQ-4B21" },
	kmAtual: 49_920,
	kmProximaRevisao: 50_000,
} satisfies TVehicleReviewAlertEmailProps;
