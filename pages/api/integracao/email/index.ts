import { sendTemplatedEmail } from "@/lib/emails";
import { getAppUrl } from "@/lib/emails/theme";
import ContractRequestApprovedEmail, { getContractRequestApprovedEmailSubject } from "@/lib/emails/templates/contract-request-approved";
import MaintenanceExecutedEmail, { getMaintenanceExecutedEmailSubject } from "@/lib/emails/templates/maintenance-executed";
import MeterChangeEmail, { getMeterChangeEmailSubject } from "@/lib/emails/templates/meter-change";
import { apiHandler, validateAuthenticationWithSession } from "@/utils/api";
import createHttpError from "http-errors";
import type { NextApiHandler } from "next";
import { createElement } from "react";
import { z } from "zod";

const CONTAS_A_RECEBER = ["contasareceber@ampereenergias.com.br"];
const SOLICITACAO_CONTRATO_CC = [
	"comercial@ampereenergias.com.br",
	"estagioadmampere@outlook.com",
	"amperecontasareceber@outlook.com",
	"felipe.tadeu@ampereenergias.com.br",
];

const ContractName = z.string().trim().min(1, "Nome do contrato não informado.").max(300, "Nome do contrato muito longo.");
const DateInput = z.string().trim().min(1, "Data não informada.").max(40, "Data inválida.");

// O cliente informa só o tipo de aviso e os dados dele: assunto, texto e destinatários
// são montados aqui no servidor.
export const InternalEmailSchema = z.discriminatedUnion("kind", [
	z.object({ kind: z.literal("TROCA_MEDIDOR"), nomeContrato: ContractName, dataTroca: DateInput }),
	z.object({
		kind: z.literal("MANUTENCAO_EXECUTADA"),
		nomeContrato: ContractName,
		dataManutencao: DateInput,
		plano: z.string().trim().max(120).optional().nullable(),
	}),
	z.object({
		kind: z.literal("SOLICITACAO_CONTRATO_APROVADA"),
		nomeContrato: ContractName,
		idSolicitacao: z.string().regex(/^[a-f0-9]{24}$/i, "ID da solicitação inválido."),
	}),
]);
export type TInternalEmailInput = z.infer<typeof InternalEmailSchema>;

type PostResponse = { message: string };

const sendInternalEmailRoute: NextApiHandler<PostResponse> = async (req, res) => {
	const session = await validateAuthenticationWithSession(req, res);
	const input = InternalEmailSchema.parse(req.body);

	try {
		switch (input.kind) {
			case "TROCA_MEDIDOR": {
				const props = { nomeContrato: input.nomeContrato, dataTroca: input.dataTroca };
				await sendTemplatedEmail({ to: CONTAS_A_RECEBER, subject: getMeterChangeEmailSubject(props), template: createElement(MeterChangeEmail, props) });
				break;
			}
			case "MANUTENCAO_EXECUTADA": {
				const props = { nomeContrato: input.nomeContrato, dataManutencao: input.dataManutencao, plano: input.plano };
				await sendTemplatedEmail({
					to: CONTAS_A_RECEBER,
					subject: getMaintenanceExecutedEmailSubject(props),
					template: createElement(MaintenanceExecutedEmail, props),
				});
				break;
			}
			case "SOLICITACAO_CONTRATO_APROVADA": {
				const props = {
					nomeContrato: input.nomeContrato,
					formularioUrl: `${getAppUrl()}/comercial/publicoFormulario/${input.idSolicitacao}`,
					aprovadoPor: session.user.nome,
				};
				await sendTemplatedEmail({
					to: CONTAS_A_RECEBER,
					cc: SOLICITACAO_CONTRATO_CC,
					subject: getContractRequestApprovedEmailSubject(props),
					template: createElement(ContractRequestApprovedEmail, props),
				});
				break;
			}
		}
	} catch (error) {
		console.error("[INTERNAL_EMAIL] Falha ao enviar e-mail", { kind: input.kind, error });
		throw new createHttpError.BadGateway("Não foi possível enviar o e-mail.");
	}

	return res.status(200).json({ message: "Email enviado com sucesso !" });
};

export default apiHandler({ POST: sendInternalEmailRoute });
