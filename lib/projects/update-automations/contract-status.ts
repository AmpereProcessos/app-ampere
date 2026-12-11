import { type Collection, type WithId, ObjectId } from "mongodb";
import type { TProject } from "@/utils/schemas/projects";
import type { TOpportunity } from "@/utils/schemas/crm/opportunity.schema";
import { createElement } from "react";
import { sendTemplatedEmail } from "@/lib/emails";
import ContractRescindedEmail, { getContractRescindedEmailSubject } from "@/lib/emails/templates/contract-rescinded";
import ContractSignedEmail, { getContractSignedEmailSubject } from "@/lib/emails/templates/contract-signed";
import { getContractValue } from "@/utils/methods/util/projects";
import connectToCRMDatabase from "@/utils/services/mongodb/crm/main";
import dayjs from "dayjs";
import type { ProjectUpdateAutomationContext } from "./types";

/** Date corrections are independent of signing notifications and coverage initialization. */
export async function syncProjectOpportunityWinDate({
  project,
  previous,
  updateKeys,
}: ProjectUpdateAutomationContext) {
  if (
    !project.idProjetoCRM ||
    project.contrato.status !== "ASSINADO" ||
    previous.contrato.status !== "ASSINADO"
  ) return;
  const signatureWasSubmitted =
    updateKeys.includes("contrato.dataAssinatura") || updateKeys.includes("contrato");
  if (!signatureWasSubmitted) return;

  const crmDb = await connectToCRMDatabase();
  const opportunitiesCollection = crmDb.collection<TOpportunity>("opportunities");
  // Update the leaf only, preserving proposal, project, request and loss metadata.
  // Repeated saves also retry synchronization after a partial failure.
  const response = await opportunitiesCollection.updateOne(
    { _id: new ObjectId(project.idProjetoCRM) },
    { $set: { "ganho.data": project.contrato.dataAssinatura || null } },
  );
  if (!response.acknowledged || response.matchedCount === 0) {
    throw new Error("Não foi possível sincronizar a data de ganho da oportunidade CRM vinculada.");
  }
}

type HandleProjectSigningAutomationParams = {
  project: WithId<TProject>;
  previous: WithId<TProject>;
  projectsCollection: Collection<TProject>;
};
export async function handleProjectSigningAutomation({
  project,
  previous,
  projectsCollection,
}: HandleProjectSigningAutomationParams) {
  const notifyEmails = ["financeiro@ampereenergias.com.br", "contasareceber@ampereenergias.com.br"];

  const newContractStatus = project.contrato.status;
  const previousContractStatus = previous.contrato.status;

  const isBeingSigned =
    previousContractStatus !== newContractStatus && newContractStatus === "ASSINADO";
  if (!isBeingSigned) return;

  const signedEmailProps = {
    projeto: {
      id: project._id.toString(),
      codigo: project.qtde,
      nomeContrato: project.nomeDoContrato,
      tipoServico: project.tipoDeServico,
      dataAssinatura: project.contrato.dataAssinatura,
      valorContrato: getContractValue({
        projectValue: project.sistema?.valorProjeto,
        paValue: project.padrao?.valor,
        structureValue: project.estruturaPersonalizada?.valor,
        oemValue: project.oem?.valor,
        insuranceValue: project.seguro?.valor,
      }),
      formaPagamento: project.pagamento?.forma,
      vendedor: project.vendedor?.nome,
    },
    cliente: {
      email: project.email,
      cpfCnpj: project.cpf_cnpj,
      telefone: project.telefone,
      logradouro: project.logradouro,
      numero: project.numeroResidencia,
      bairro: project.bairro,
      cidade: project.cidade,
      uf: project.uf,
      cep: project.cep,
    },
  };
  const resendResponse = await sendTemplatedEmail({
    to: notifyEmails,
    subject: getContractSignedEmailSubject(signedEmailProps),
    template: createElement(ContractSignedEmail, signedEmailProps),
  });
  console.log("[HANDLE PROJECT SIGNING AUTOMATION] RESEND RESPONSE", resendResponse);

  if (project.idProjetoCRM) {
    const crmDb = await connectToCRMDatabase();
    const opportunitiesCollection = crmDb.collection<TOpportunity>("opportunities");

    await opportunitiesCollection.updateOne(
      { _id: new ObjectId(project.idProjetoCRM) },
      {
        $set: {
          ganho: {
            idProjeto: project._id.toString(),
            idProposta: project.idPropostaCRM,
            data: project.contrato.dataAssinatura,
            idSolicitacao: project.idSolicitacaoContrato,
            dataSolicitacao: project.contrato.dataSolicitacao,
          },
          perda: {
            data: null,
            descricaoMotivo: null,
          },
        },
      },
    );
  }
  if (project.tipoDeServico === "SEGURO DE SISTEMA FOTOVOLTAICO") {
    await projectsCollection.updateOne(
      { _id: new ObjectId(project._id) },
      {
        $set: {
          "seguro.dataInicio": project.contrato.dataAssinatura,
          "seguro.dataFim": dayjs(project.contrato.dataAssinatura).add(365, "days").toISOString(),
        },
      },
    );
  }
  if (
    project.tipoDeServico === "OPERAÇÃO E MANUTENÇÃO" ||
    project.tipoDeServico === "MONITORAMENTO"
  ) {
    await projectsCollection.updateOne(
      { _id: new ObjectId(project._id) },
      {
        $set: {
          "oem.dataInicio": project.contrato.dataAssinatura,
          "oem.dataFim": dayjs(project.contrato.dataAssinatura).add(365, "days").toISOString(),
        },
      },
    );
  }
}

type HandleProjectRescissionAutomationParams = {
  project: WithId<TProject>;
  previous: WithId<TProject>;
};
export async function handleProjectRescissionAutomation({
  project,
  previous,
}: HandleProjectRescissionAutomationParams) {
  const newContractStatus = project.contrato.status;
  const previousContractStatus = previous.contrato.status;

  const isBeingRescinded =
    previousContractStatus !== newContractStatus && newContractStatus === "RESCISÃO DE CONTRATO";
  if (!isBeingRescinded) return;

  const notifyEmails = ["financeiro@ampereenergias.com.br", "contasareceber@ampereenergias.com.br"];

  const rescindedEmailProps = {
    projeto: {
      id: project._id.toString(),
      codigo: project.qtde,
      nomeContrato: project.nomeDoContrato,
      tipoServico: project.tipoDeServico,
    },
  };
  const resendResponse = await sendTemplatedEmail({
    to: notifyEmails,
    subject: getContractRescindedEmailSubject(rescindedEmailProps),
    template: createElement(ContractRescindedEmail, rescindedEmailProps),
  });
  console.log("[HANDLE PROJECT RESCINDING AUTOMATION] RESEND RESPONSE", resendResponse);

  if (project.idProjetoCRM) {
    const crmDb = await connectToCRMDatabase();
    const opportunitiesCollection = crmDb.collection<TOpportunity>("opportunities");
    await opportunitiesCollection.updateOne(
      { _id: new ObjectId(project.idProjetoCRM) },
      {
        $set: {
          ganho: { data: null },
          perda: { data: new Date().toISOString(), descricaoMotivo: "RESCISÃO CONTRATUAL" },
        },
      },
    );
  }
}

type HandleProjectUnsigningAutomationParams = {
  project: WithId<TProject>;
  previous: WithId<TProject>;
};
export async function handleProjectUnsigningAutomation({
  project,
  previous,
}: HandleProjectUnsigningAutomationParams) {
  // No email notification on this automation
  const newContractStatus = project.contrato.status;
  const previousContractStatus = previous.contrato.status;

  const isBeingUnsigned =
    previousContractStatus !== newContractStatus &&
    previousContractStatus === "ASSINADO" &&
    newContractStatus !== "RESCISÃO DE CONTRATO";

  if (!isBeingUnsigned) return;
  if (project.idProjetoCRM) {
    const crmDb = await connectToCRMDatabase();
    const opportunitiesCollection = crmDb.collection<TOpportunity>("opportunities");
    await opportunitiesCollection.updateOne(
      { _id: new ObjectId(project.idProjetoCRM) },
      { $set: { ganho: { data: null }, perda: { data: null, descricaoMotivo: null } } },
    );
  }
}
