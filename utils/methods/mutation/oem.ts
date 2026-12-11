import { TProjectDTO } from "@/utils/schemas/projects";
import { QueryClient } from "@tanstack/react-query";
import { sendEmail } from "../email";
import { updateProject } from "./clients";

type HandleOeMUpdateParams = {
	previousData: TProjectDTO;
	newData: TProjectDTO;
	changes: { [key: string]: any };
	queryClient: QueryClient;
};
export async function handleOeMUpdate({ previousData, newData, changes, queryClient }: HandleOeMUpdateParams) {
	const projectId = previousData._id;

	const hasOeMPlan =
		previousData.oem.aplicavel && !["NÃO SE APLICA", "INCLUSO NO CONTRATO", "NÃO DEFINIDO", null].includes(previousData.oem.plano || "");

	const previousMaintenanceDate = previousData.manutencaoPreventiva.data;
	const newMaintenanceDate = newData.manutencaoPreventiva.data;

	if (hasOeMPlan && !!newMaintenanceDate && previousMaintenanceDate != newMaintenanceDate) {
		await sendEmail({
			kind: "MANUTENCAO_EXECUTADA",
			nomeContrato: newData.nomeDoContrato,
			dataManutencao: newMaintenanceDate,
			plano: previousData.oem.plano,
		});
	}
	// Update project
	await updateProject({ id: projectId, changes: changes });

	return "Atualizações feitas com sucesso";
}
