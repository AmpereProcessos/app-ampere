import z from "zod";
import type { TActivityDTO } from "./activities";
import type { TClientDTO } from "./crm/client.schema";
import { ProductItemSchema, ServiceItemSchema } from "./crm/kits.schema";
import type { THomologation } from "./partial/homologation";
import { GeneralHomologationSchema } from "./partial/homologation";
import { ProjectJourneyLegacySchema, ProjectJourneySchema } from "./project-journey";
import { PurchaseUpdateItemSchema } from "./purchases";
import { zodTypeError } from "@/lib/zod-errors";

export const RestrictionSchema = z.object({
  aplicavel: z
    .boolean({ error: zodTypeError({ invalidType: "Tipo não válido para a aplicabilidade da restrição." }) })
    .optional()
    .nullable(),
  observacoes: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para as observações da restrição." }) })
    .optional()
    .nullable(),
  data: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data da restrição." }) })
    .datetime()
    .optional()
    .nullable(),
  autor: z.object({
    id: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do autor da restrição." }) }),
    nome: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome do autor da restrição." }) }),
    avatar_url: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o avatar do autor da restrição." }) })
      .optional()
      .nullable(),
  }),
});
export type TProjectRestriction = z.infer<typeof RestrictionSchema>;

export const ResourceItemSchema = z.object({
  idMaterial: z.string({
    error: zodTypeError({ required: "ID do material não informado.", invalidType: "Tipo não válido para o ID do material." }),
  }),
  nome: z.string({
    error: zodTypeError({ required: "Nome do material não informado.", invalidType: "Tipo não válido para o nome do material." }),
  }),
  quantidade: z.number({
    error: zodTypeError({ required: "Quantidade do material não informada.", invalidType: "Tipo não válido para a quantidade do material." }),
  }),
  quantidadePrevista: z.number({
    error: zodTypeError({ required: "Quantidade prevista do material não informada.", invalidType: "Tipo não válido para a quantidade prevista do material." }),
  }),
  unidade: z.string({
    error: zodTypeError({ required: "Unidade do material não informada.", invalidType: "Tipo não válido para a unidade do material." }),
  }),
  precoUnitario: z.number({
    error: zodTypeError({ required: "Preço unitário do material não informado.", invalidType: "Tipo não válido para o preço unitário do material." }),
  }),
  movimentacoes: z.array(
    z.object({
      titulo: z.string({
        error: zodTypeError({ required: "Título da movimentação não informado.", invalidType: "Tipo não válido para o título da movimentação." }),
      }),
      quantidade: z.number({
        error: zodTypeError({ required: "Quantidade da movimentação não informada.", invalidType: "Tipo não válido para a quantidade da movimentação." }),
      }),
      precoUnitario: z.number({
        error: zodTypeError({ required: "Preço unitário da movimentação não informado.", invalidType: "Tipo não válido para o preço unitário da movimentação." }),
      }),
      data: z.string({
        error: zodTypeError({ required: "Data da movimentação não informada.", invalidType: "Tipo não válido para a data da movimentação." }),
      }),
      idCompra: z
        .string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID da compra." }) })
        .optional()
        .nullable(),
      idFormularioSaida: z
        .string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do formulário de saída." }) })
        .optional()
        .nullable(),
    }),
  ),
});

export const ProjectTagSchema = z.object({
  id: z.string({
    error: zodTypeError({ required: "ID da etiqueta inválido.", invalidType: "Tipo não válido para o ID da etiqueta." }),
  }),
  titulo: z.string({
    error: zodTypeError({ required: "Título da tag de compra não informado.", invalidType: "Tipo não válido para o título da tag." }),
  }),
  cores: z.object({
    primaria: z.string({
      error: zodTypeError({ required: "Código da cor da etiqueta não fornecido.", invalidType: "Tipo não válido para o código de cor da etiqueta." }),
    }),
    secundaria: z.string({
      error: zodTypeError({ required: "Código da cor secundária da etiqueta não fornecido.", invalidType: "Tipo não válido para o código de cor secundária da etiqueta." }),
    }),
  }),
  dataInsercao: z.string({
    error: zodTypeError({ required: "Data de inserção da tag não informada.", invalidType: "Tipo não válido para a data de inserção." }),
  }),
});
const MaintenanceItem = z.object({
  titulo: z.string({
    error: zodTypeError({ required: "Título da manutenção não informado.", invalidType: "Tipo não válido para o título da manutenção." }),
  }),
  dataEfetivacao: z
    .string({
      error: zodTypeError({ required: "Data de efetivação da manutenção não informada.", invalidType: "Tipo não válido para a data de efetivação da manutenção." }),
    })
    .optional()
    .nullable(),
});
export const ProjectComissionedUserSchema = z.object({
  idCrm: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do comissionado." }) })
    .optional()
    .nullable(),
  nome: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome do comissionado." }) }),
  papel: z.enum(["VENDEDOR", "INSIDER", "INDICADOR", "ANALISTA TÉCNICO"]),
  porcentagem: z.number({
    error: zodTypeError({ invalidType: "Tipo não válido para a porcentagem do comissionado." }),
  }),
  valor: z
    .number({ error: zodTypeError({ invalidType: "Tipo não válido para o valor do comissionado." }) })
    .optional()
    .nullable(),
  avatar_url: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para o avatar do comissionado." }) })
    .optional()
    .nullable(),
  dataEfetivacao: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a efetivação do comissionado." }) })
    .optional()
    .nullable(),
  dataPagamento: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para o pagamento realizado do comissionado." }) })
    .optional()
    .nullable(),
  dataValidacao: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de validação do comissionado." }) })
    .optional()
    .nullable(),
});
export type TProjectComissionedUser = z.infer<typeof ProjectComissionedUserSchema>;

const GeneralProjectSchema = z.object({
  app: z.object({
    data: z
      .string({
        error: zodTypeError({ invalidType: "Tipo não válido para a data de configuração do app do cliente." }),
      })
      .optional()
      .nullable(),
    login: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para o login do app do cliente." }) })
      .optional()
      .nullable(),
    senha: z
      .union([
        z.string({ error: zodTypeError({ invalidType: "Tipo não válido para a senha do app do cliente." }) }),
        z.number(),
      ])
      .optional()
      .nullable(),
  }),
  bairro: z.string(),
  canalVenda: z.string(),
  cep: z.union([z.string(), z.number()]).optional().nullable(),
  cidade: z.string(),
  longitude: z.string().optional().nullable(),
  latitude: z.string().optional().nullable(),
  codigoSVB: z.union([z.string(), z.number()]),
  etiquetas: z.array(ProjectTagSchema).optional().nullable(),
  dataValidacaoComercial: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de validação comercial." }) })
    .optional()
    .nullable(),
  comissionamento: z
    .object({
      comercial: z.boolean().optional().nullable(),
      suprimentos: z.boolean().optional().nullable(),
      projetos: z.boolean().optional().nullable(),
    })
    .optional()
    .nullable(),
  comissoes: z
    .object({
      dataReferencia: z
        .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de referência da comissão." }) })
        .optional()
        .nullable(),
      valorComissionavel: z
        .number({ error: zodTypeError({ invalidType: "Tipo não válido para o valor comissionável." }) })
        .optional()
        .nullable(),
      itensComissionaveis: z
        .array(z.enum(["SISTEMA", "PADRÃO", "ESTRUTURA PERSONALIZADA", "OEM", "SEGURO"]))
        .optional()
        .nullable(),
      comissionados: z.array(ProjectComissionedUserSchema).optional().nullable(),

      // Deprecated fields
      efetivado: z
        .boolean({
          error: zodTypeError({ invalidType: "Tipo não válido para a efetivação da comissão." }),
        })
        .optional()
        .nullable(),
      pagamentoRealizado: z
        .boolean({
          error: zodTypeError({ invalidType: "Tipo não válido para o pagamento realizado da comissão." }),
        })
        .optional()
        .nullable(),
      porcentagemVendedor: z
        .number({
          error: zodTypeError({ invalidType: "Tipo não válido para a porcentagem do vendedor da comissão." }),
        })
        .optional()
        .nullable(),
      porcentagemInsider: z
        .number({
          error: zodTypeError({ invalidType: "Tipo não válido para a porcentagem do insider da comissão." }),
        })
        .optional()
        .nullable(),

      dataValidacaoVendedor: z
        .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de validação do vendedor." }) })
        .optional()
        .nullable(),
      dataValidacaoInsider: z
        .string({ error: zodTypeError({ invalidType: "Tipo não válido para a data de validação do insider." }) })
        .optional()
        .nullable(),
    })
    .optional()
    .nullable(),
  compra: z.object({
    localizacaoEntrega: z
      .object({
        cep: z.string().optional().nullable(),
        uf: z.string().optional().nullable(),
        cidade: z.string().optional().nullable(),
        bairro: z.string().optional().nullable(),
        endereco: z.string().optional().nullable(),
        numeroOuIdentificador: z.string().optional().nullable(),
        distancia: z.number().optional().nullable(),
        complemento: z.string().optional().nullable(),
        latitude: z.string().optional().nullable(),
        longitude: z.string().optional().nullable(),
      })
      .optional()
      .nullable(),
    atualizacoes: z.array(PurchaseUpdateItemSchema).optional().nullable(),
    dataEntrega: z.string().optional().nullable(),
    dataLiberacao: z.string().optional().nullable(),
    dataMaxPagamento: z.string().optional().nullable(),
    dataRequisicaoPagamento: z.string().optional().nullable(), // Payment request was sent to client
    dataPagamento: z.string().optional().nullable(), // Money received from client
    dataPagamentoEquipamentos: z.string().optional().nullable(), // Payment to supplier
    dataPedido: z.string().optional().nullable(),
    fornecedor: z.string().optional().nullable(),
    informacoes: z.string().optional().nullable(),
    kitInfo: z.string().optional().nullable(),
    liberacao: z.boolean().optional().nullable(),
    localEntrega: z.string().optional().nullable(),
    previsaoEntrega: z.string().optional().nullable(),
    previsaoValorDoKit: z.number().optional().nullable(),
    rastreio: z.string().optional().nullable(),
    status: z.string().optional().nullable(), // select-options
    statusEntrega: z.string().optional().nullable(), // select-options,
    statusLiberacao: z.string().optional().nullable(), // select-options,
    tipoDoKit: z.string().optional().nullable(), // select-options,
    valorDoKit: z.number().optional().nullable(),
    valorFrete: z.number().optional().nullable(),
  }),
  alocacoes: z.array(ResourceItemSchema).optional().nullable(),
  conferencias: z.object({
    status: z.enum(["CONCLUÍDO", "PENDÊNCIAS"]).optional().nullable(),
    observacoes: z
      .string({ error: zodTypeError({ invalidType: "Tipo não válido para as observações da conferência." }) })
      .optional()
      .nullable(),
    energiaInjetada: z.object({
      data: z.string().optional().nullable(),
      status: z.union([z.literal("REALIZADO"), z.literal("NÃO REALIZADO")]),
    }),
    monitoramentoFeito: z.object({
      data: z.string().optional().nullable(),
      status: z.union([z.literal("REALIZADO"), z.literal("NÃO REALIZADO")]),
    }),
    usinaLigada: z.object({
      data: z.string().optional().nullable(),
      status: z.union([z.literal("REALIZADO"), z.literal("NÃO REALIZADO")]),
    }),
  }),
  contrato: z.object({
    dataAssinatura: z.string().optional().nullable(),
    dataLiberacao: z.string().optional().nullable(),
    dataSolicitacao: z.string().optional().nullable(),
    formaAssinatura: z.union([
      z.literal("FISICO"),
      z.literal("DIGITAL"),
      z.literal("NÃO DEFINIDO"),
    ]),
    status: z.string().optional().nullable(),
  }),
  cpf_cnpj: z.union([z.string(), z.number()]),
  inscricaoRural: z.string().optional().nullable(),
  dadosCemig: z.object({
    distCreditos: z.union([z.literal("NÃO"), z.literal("SIM"), z.literal("NÃO DEFINIDO")]),
    numeroInstalacao: z.union([z.string(), z.number()]),
    qtdeDistCreditos: z.number().optional().nullable(),
    titularProjeto: z.string(),
  }),
  dataNascimento: z.string().optional().nullable(),
  email: z.string().optional().nullable(),
  produtos: z.array(ProductItemSchema).optional().nullable(),
  servicos: z.array(ServiceItemSchema).optional().nullable(),
  estruturaPersonalizada: z.object({
    aplicavel: z
      .union([z.literal("SIM"), z.literal("NÃO")])
      .optional()
      .nullable(),
    dataEntrega: z.string().optional().nullable(),
    dataMontagem: z.string().optional().nullable(),
    respPagamento: z
      .union([z.literal("CLIENTE"), z.literal("AMPERE"), z.literal("NÃO SE APLICA")])
      .optional()
      .nullable(),
    status: z.string().optional().nullable(),
    statusEntrega: z.string(),
    tipo: z.string().optional().nullable(),
    valor: z.number().optional().nullable(),
  }),
  faturamento: z.object({
    necessarioNotaFiscalAdiantada: z.boolean().optional().nullable(),
    necessarioCodigoFiname: z.boolean().optional().nullable(),
    necessarioInscricaoRural: z.boolean().optional().nullable(),
    cnpjFaturamento: z.union([z.number(), z.string()]),
    concluido: z.boolean().optional().nullable(),
    dataFaturamento: z.string().optional().nullable(),
    empresaFaturamento: z
      .union([
        z.literal("AMPERE ENERGIAS"),
        z.literal("ANALISE DO FINANCEIRO"),
        z.literal("IZAIRA SERVIÇOS"),
      ])
      .optional()
      .nullable(),
    observacoes: z.string().optional().nullable(),
    previsaoFaturamento: z.string().optional().nullable(),
  }),
  nomeParceiro: z.string().optional().nullable(),
  idParceiro: z.string().optional().nullable(),
  idProjetoCRM: z.string().optional().nullable(),
  idMarketing: z.string().optional().nullable(),
  idPropostaCRM: z.string().optional().nullable(),
  idClienteCRM: z.string().optional().nullable(),
  idContaAzulVenda: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para ID de referência da venda em Conta Azul." }) })
    .optional()
    .nullable(),
  idContaAzulCliente: z
    .string({
      error: zodTypeError({ invalidType: "Tipo não válido para ID de referência do cliente em Conta Azul." }),
    })
    .optional()
    .nullable(),
  idContaAzulCentroCusto: z
    .string({
      error: zodTypeError({ invalidType: "Tipo não válido para ID de referência do centro de custo em Conta Azul." }),
    })
    .optional()
    .nullable(),
  idSolicitacaoContrato: z.string().optional().nullable(),
  idVisitaTecnica: z.string().optional().nullable(),
  indicacao: z.object({
    contato: z.string().optional().nullable(),
    quemIndicou: z.string().optional().nullable(),
  }),
  insider: z.string().optional().nullable(),
  // jornada: z.union([ProjectJourneyLegacySchema, ProjectJourneySchema]),
  jornada: ProjectJourneySchema,
  linkDrive: z.string(),
  links: z.object({
    chamadosSuporte: z
      .array(
        z.object({
          title: z.string(),
          link: z.string(),
          format: z.string(),
          category: z.string(),
          // Define the schema for LinksItem here
        }),
      )
      .optional()
      .nullable(),
    chamadosSuprimentos: z
      .array(
        z.object({
          title: z.string(),
          link: z.string(),
          format: z.string(),
          category: z.string(),
          // Define the schema for LinksItem here
        }),
      )
      .optional()
      .nullable(),
    contratos: z
      .array(
        z.object({
          title: z.string(),
          link: z.string(),
          format: z.string(),
          category: z.string(),
          // Define the schema for LinksItem here
        }),
      )
      .optional()
      .nullable(),
    documentos: z
      .array(
        z.object({
          title: z.string(),
          link: z.string(),
          format: z.string(),
          category: z.string(),
          // Define the schema for LinksItem here
        }),
      )
      .optional()
      .nullable(),
    equipamentos: z
      .array(
        z.object({
          title: z.string(),
          link: z.string(),
          format: z.string(),
          category: z.string(),
          // Define the schema for LinksItem here
        }),
      )
      .optional()
      .nullable(),
    manutencaoPreventiva: z
      .array(
        z.object({
          title: z.string(),
          link: z.string(),
          format: z.string(),
          category: z.string(),
          // Define the schema for LinksItem here
        }),
      )
      .optional()
      .nullable(),
    obras: z
      .array(
        z.object({
          title: z.string(),
          link: z.string(),
          format: z.string(),
          category: z.string(),
          // Define the schema for LinksItem here
        }),
      )
      .optional()
      .nullable(),
    projetos: z
      .array(
        z.object({
          title: z.string(),
          link: z.string(),
          format: z.string(),
          category: z.string(),
          // Define the schema for LinksItem here
        }),
      )
      .optional()
      .nullable(),
    visitaTecnica: z
      .array(
        z.object({
          title: z.string(),
          link: z.string(),
          format: z.string(),
          category: z.string(),
          // Define the schema for LinksItem here
        }),
      )
      .optional()
      .nullable(),
  }),
  logradouro: z.string(),
  manutencaoPreventiva: z.object({
    data: z.string().optional().nullable(),
    status: z.union([z.literal("NÃO REALIZADO"), z.literal("REALIZADO")]),
  }),
  manutencoes: z.array(MaintenanceItem),
  material: z.object({
    avarias: z.boolean().optional().nullable(),
    chamadoIrregularidade: z.boolean().optional().nullable(), // EXCLUIR,
    conferenciaFeita: z.boolean().optional().nullable(),
    descricaoProblema: z.string().optional().nullable(),
    disjuntores: z
      .array(
        z.object({
          corrente: z.number(),
          qtde: z.number(),
          tipo: z.union([z.literal("MONOFÁSICO"), z.literal("BIFÁSICO"), z.literal("TRIFÁSICO")]),
        }),
      )
      .optional()
      .nullable(),
    previsaoCustos: z.number().optional().nullable(),
    efetivoCustos: z.number().optional().nullable(),
    entregaFaltando: z.boolean().optional().nullable(),
    materialFaltante: z.string().optional().nullable(),
    statusSeparacao: z.union([
      z.literal("SEPARADO"),
      z.literal("NÃO DEFINIDO"),
      z.literal("INICIAR SEPARAÇÃO"),
    ]),
  }),
  medidor: z.object({
    data: z.string().optional().nullable(),
    status: z.string().optional().nullable(),
  }),
  nomeDoContrato: z.string(),
  nomeDoProjeto: z.string(),
  nps: z.number().optional().nullable(),
  satisfacao: z.object({
    venda: z.number().optional().nullable(),
    entrega: z.number().optional().nullable(),
    execucao: z.number().optional().nullable(),
    posVenda: z.number().optional().nullable(),
  }),
  numeroResidencia: z.union([z.string(), z.number()]).optional().nullable(),
  // Define a principal ordem de serviço do projeto (ou seja, aquela que define o serviço principal do projeto, ex: Montagem do Sistema Fotovoltaico p/ projetos de SISTEMA FOTOVOLTAICO)
  idOrdemServico: z
    .string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID da ordem de serviço." }) })
    .optional()
    .nullable(),
  obra: z.object({
    checklist: z
      .union([z.literal("SIM"), z.literal("NÃO")])
      .optional()
      .nullable(),
    agendamentoEntrada: z.string().optional().nullable(),
    agendamentoSaida: z.string().optional().nullable(),
    entrada: z.string().optional().nullable(),
    saida: z.string().optional().nullable(),
    responsaveis: z
      .array(
        z.object({
          id: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o ID do responsável." }) }),
          nome: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o nome do responsável." }) }),
          avatar_url: z
            .string({ error: zodTypeError({ invalidType: "Tipo não válido para o avatar do responsável." }) })
            .optional()
            .nullable(),
          telefone: z
            .string({ error: zodTypeError({ invalidType: "Tipo não válido para o telefone do responsável." }) })
            .optional()
            .nullable(),
          email: z
            .string({ error: zodTypeError({ invalidType: "Tipo não válido para o email do responsável." }) })
            .optional()
            .nullable(),
          dataValidacao: z
            .string({
              error: zodTypeError({ invalidType: "Tipo não válido para a data de validação do responsável." }),
            })
            .optional()
            .nullable(),
        }),
      )
      .optional()
      .nullable(),
    equipeResp: z.string().optional().nullable(),
    laudo: z
      .union([z.literal("EMITIDO"), z.literal("EM ESTUDO"), z.literal("NÃO DEFINIDO")])
      .optional()
      .nullable(),
    observacoes: z.string(),
    statusDaObra: z.string().optional().nullable(), // select-options
    statusSolicitacao: z.string().optional().nullable(),
    pendencias: z.string().optional().nullable(),
    trafo: z.string().optional().nullable(),
  }),
  obsComercial: z.string().optional().nullable(),
  oem: z.object({
    aplicavel: z.boolean().optional().nullable(),
    diagnostico: z.string().optional().nullable(),
    duracao: z.number().optional().nullable(),
    dataInicio: z.string().datetime().optional().nullable(),
    dataFim: z.string().datetime().optional().nullable(),
    oemConcluido: z.boolean().optional().nullable(),
    plano: z.string().optional().nullable(),

    qtdeModulos: z.number().optional().nullable(),
    qtdeInversores: z.number().optional().nullable(),

    qtdeManutencoes: z.number().optional().nullable(),
    valor: z.number().optional().nullable(),
  }),
  seguro: z.object({
    aplicavel: z.boolean(),
    valor: z.number().optional().nullable(),
    duracao: z.number().optional().nullable(),
    dataInicio: z.string().optional().nullable(),
    dataFim: z.string().optional().nullable(),
  }),
  ondeTrabalha: z.string(),
  padrao: z.object({
    aumentoCarga: z.object({
      aplicavel: z.boolean(),
      dataEfetivacao: z.string().optional().nullable(),
    }),
    caixaConjugada: z.string().optional().nullable(),
    respInstalacao: z
      .union([z.literal("CLIENTE"), z.literal("AMPERE"), z.literal("NÃO SE APLICA")])
      .optional()
      .nullable(),
    respPagamento: z.string().optional().nullable(),
    tipo: z.string().optional().nullable(),
    tipoEntrada: z
      .union([z.literal("AÉREA"), z.literal("SUBTERRÂNEO")])
      .optional()
      .nullable(),
    valor: z.number().optional().nullable(),
  }),
  pagamento: z.object({
    cobrancaFeita: z.boolean(),
    contatoPagador: z.string(),
    credor: z.string().optional().nullable(), // select options
    credorNomeGerente: z.string().optional().nullable(),
    credorContatoGerente: z.string().optional().nullable(),
    dataRecebimento: z.string().optional().nullable(),
    forma: z
      .union([z.literal("FINANCIAMENTO"), z.literal("CAPITAL PRÓPRIO")])
      .optional()
      .nullable(),

    pagador: z.object({
      nome: z.string({
        error: zodTypeError({ required: "Nome do pagador não informado.", invalidType: "Tipo não válido para o nome do pagador." }),
      }),
      cpfCnpj: z.string({
        error: zodTypeError({ required: "CPF ou CNPJ do pagador não informado.", invalidType: "Tipo não válido para o CPF ou CNPJ do pagador." }),
      }),
      telefone: z.string({
        error: zodTypeError({ required: "Telefone do pagador não informado.", invalidType: "Tipo não válido para o telefone do pagador." }),
      }),
      email: z
        .string({
          error: zodTypeError({ required: "Email do pagador não informado.", invalidType: "Tipo não válido para o email do pagador." }),
        })
        .optional()
        .nullable(),
      localizacao: z.object({
        cep: z
          .string({
            error: zodTypeError({ invalidType: "Tipo não válido para o CEP do pagador." }),
          })
          .optional()
          .nullable(),
        uf: z.string({
          error: zodTypeError({ required: "UF do pagador não informada.", invalidType: "Tipo não válido para a UF do pagador." }),
        }),
        cidade: z.string({
          error: zodTypeError({ required: "Cidade do pagador não informada.", invalidType: "Tipo não válido para a cidade do pagador." }),
        }),
        bairro: z
          .string({
            error: zodTypeError({ invalidType: "Tipo não válido para o bairro do pagador." }),
          })
          .optional()
          .nullable(),
        endereco: z
          .string({
            error: zodTypeError({ invalidType: "Tipo não válido para o endereço do pagador." }),
          })
          .optional()
          .nullable(),
        numeroOuIdentificador: z
          .string({
            error: zodTypeError({ invalidType: "Tipo não válido para o número ou identificador do pagador." }),
          })
          .optional()
          .nullable(),
        complemento: z
          .string({
            error: zodTypeError({ invalidType: "Tipo não válido para o complemento do endereço do pagador." }),
          })
          .optional()
          .nullable(),
      }),
    }),
    cpf_cnpjPagador: z.string().optional().nullable(),
    retorno: z.number().optional().nullable(),
    status: z.string().optional().nullable(), // select options
    negociacao: z.string().optional().nullable(),
    metodo: z.string().optional().nullable(),
  }),
  parecer: z.object({
    dataParecerDeAcesso: z.string().optional().nullable(),
    motivoReprova: z.string().optional().nullable(),
    parecerReprovado: z.string().optional().nullable(),
    pendencias: z.string().optional().nullable(),
    qtdeDiasObraDeRede: z.number().optional().nullable(),
    qtdeReprovas: z.number().optional().nullable(),
    statusDoParecerDeAcesso: z.string().optional().nullable(), // select options
  }),
  possuiaGD: z.boolean().optional().nullable(),
  possuiDeficiencia: z
    .union([z.literal("SIM"), z.literal("NÃO")])
    .optional()
    .nullable(),
  projeto: z.object({
    acStatus: z.string().optional().nullable(), // select options
    aumentoDeCarga: z.union([z.literal("SIM"), z.literal("NÃO")]),
    dataLiberacaoDocumentacao: z.string().optional().nullable(),
    dataAssDocumentacao: z.string().optional().nullable(),
    dataSolicitacaoAcesso: z.string().optional().nullable(),
    desenhoTelhado: z.string().optional().nullable(),
    diagramaUnifilar: z.string().optional().nullable(),
    mapaDeMicro: z.string().optional().nullable(),
    fechamentoAC: z.string().optional().nullable(),
    formaAssDocumentacao: z
      .union([z.literal("DIGITAL"), z.literal("FISICA")])
      .optional()
      .nullable(),
    iniciar: z
      .union([z.literal("SIM"), z.literal("NÃO"), z.literal("NÃO DEFINIDO")])
      .optional()
      .nullable(),
    projetista: z.object({
      nome: z.string(),
      codigo: z.string(),
    }),
    projetoConcluido: z.union([z.literal("SIM"), z.literal("NÃO")]),
    realizarHomologacao: z.boolean().optional().nullable(),
  }),
  homologacao: GeneralHomologationSchema,
  qtde: z.number(),
  imagemCapaUrl: z.string().optional().nullable(),
  qualDeficiencia: z.string().optional().nullable(),
  regional: z.string().nullable(),
  relatorios: z.object({
    envioUm: z.object({
      data: z.string().optional().nullable(),
      status: z.union([z.literal("REALIZADO"), z.literal("NÃO REALIZADO")]),
    }),
    envioDois: z.object({
      data: z.string().optional().nullable(),
      status: z.union([z.literal("REALIZADO"), z.literal("NÃO REALIZADO")]),
    }),
    envioTres: z.object({
      data: z.string().optional().nullable(),
      status: z.union([z.literal("REALIZADO"), z.literal("NÃO REALIZADO")]),
    }),
    envioQuatro: z.object({
      data: z.string().optional().nullable(),
      status: z.union([z.literal("REALIZADO"), z.literal("NÃO REALIZADO")]),
    }),
  }),
  segmento: z.union([
    z.literal("RESIDENCIAL"),
    z.literal("RURAL"),
    z.literal("COMERCIAL"),
    z.literal("INDUSTRIAL"),
    z.literal("NÃO DEFINIDO"),
  ]),
  sistema: z.object({
    capacidadeBateria: z.number().optional().nullable(),
    marcaBateria: z.string(),
    qtdeBateria: z.number().optional().nullable(),
    tipoBateria: z.string(),
    marcaBomba: z.string(),
    potBomba: z.number().optional().nullable(),
    qtdeBomba: z.number().optional().nullable(),
    marcaControlador: z.string(),
    correnteControlador: z.number().optional().nullable(),
    qtdeControlador: z.number().optional().nullable(),
    tipoControlador: z.string(),
    inversor: z.string(),
    potModulos: z.union([z.number(), z.string()]).optional().nullable(),
    qtdeModulos: z.number().optional().nullable(),
    potPico: z.number(),
    topologia: z
      .union([z.literal("MICRO"), z.literal("MICRO-INVERSOR"), z.literal("INVERSOR"), z.literal("OTIMIZADOR")])
      .optional()
      .nullable(),
    valorProjeto: z.number(),
  }),
  telefone: z.string().optional().nullable(),
  uf: z.string(), // select options
  vendedor: z.object({
    idCRM: z
      .string({
        error: zodTypeError({ invalidType: "Tipo não válido para o ID de referência do CRM." }),
      })
      .optional()
      .nullable(),
    codigo: z
      .number({
        error: zodTypeError({ required: "Código do vendedor não informado.", invalidType: "Tipo não válido para o código do vendedor." }),
      })
      .optional()
      .nullable(),
    nome: z.string({
      error: zodTypeError({ required: "Nome do vendedor não informado.", invalidType: "Tipo não válido para o nome do vendedor." }),
    }),
    avatar: z
      .string({
        error: zodTypeError({ invalidType: "Tipo não válido para o avatar do vendedor." }),
      })
      .optional()
      .nullable(),
  }),
  tipoDeServico: z.string(),
  visitaTecnica: z.object({
    amperagem: z.string().optional().nullable(),
    saidaDoCliente: z
      .union([z.literal("AEREO"), z.literal("SUBTERRANEO")])
      .optional()
      .nullable(),
    status: z.string().optional().nullable(),
    tecnico: z.string().optional().nullable(),
    tipoDaTelha: z.string().optional().nullable(),
  }),
  vistoria: z.object({
    dataPedido: z.string().optional().nullable(),
    equipeDeCampoNecessaria: z
      .union([z.literal("SIM"), z.literal("NÃO")])
      .optional()
      .nullable(),
    motivoReprova: z.string().optional().nullable(),
    qtdeReprovas: z.number().optional().nullable(),
    status: z.string().optional().nullable(), // select options
    vistoriaReprovada: z
      .union([z.literal("SIM"), z.literal("NÃO")])
      .optional()
      .nullable(),
  }),
  restricao: RestrictionSchema.optional().nullable(),
});
export const PROJECTS_COLLECTION_NAME = "dados";
export type TProject = z.infer<typeof GeneralProjectSchema>;
export type TProjectWithClient = TProject & { cliente?: TClientDTO };
export type TProjectEntity = TProject & { _id: string };
export type TProjectDTO = TProject & { _id: string; atividades?: TActivityDTO[] };
export type TProjectWithClientDTO = TProjectDTO & { cliente?: TClientDTO };

export type TProjectDTOWithHomologation = TProject & { homologacao: THomologation };
export type TProjectDBSimplified = Pick<
  TProject,
  | "nomeDoContrato"
  | "tipoDeServico"
  | "contrato"
  | "qtde"
  | "vendedor"
  | "telefone"
  | "email"
  | "codigoSVB"
  | "etiquetas"
  | "cep"
  | "uf"
  | "cidade"
  | "bairro"
  | "logradouro"
  | "numeroResidencia"
  | "idVisitaTecnica"
>;
export type TProjectDTODBSimplified = TProjectDBSimplified & { _id: string };

export type TMonitoringProjectDTOSimplified = TProjectDTODBSimplified & {
  oem: TProject["oem"];
  atividades?: TActivityDTO[];
};

export const ProjectDBSimplifiedProjection = {
  _id: 1,
  nomeDoContrato: 1,
  tipoDeServico: 1,
  "contrato.status": 1,
  qtde: 1,
  vendedor: 1,
  telefone: 1,
  email: 1,
  codigoSVB: 1,
  etiquetas: 1,
  cep: 1,
  uf: 1,
  cidade: 1,
  bairro: 1,
  logradouro: 1,
  numeroResidencia: 1,
  idVisitaTecnica: 1,
};

// Projeção enxuta usada pelo painel de resumo do seletor de projetos (components/inputs/project-picker).
// Mantenha em sincronia com TProjectResume e com pages/api/projects/resumo/[id].ts.
export type TProjectResume = Pick<
  TProject,
  | "qtde"
  | "nomeDoContrato"
  | "tipoDeServico"
  | "codigoSVB"
  | "canalVenda"
  | "telefone"
  | "email"
  | "cpf_cnpj"
  | "vendedor"
  | "insider"
  | "idProjetoCRM"
  | "etiquetas"
  | "cep"
  | "uf"
  | "cidade"
  | "bairro"
  | "logradouro"
  | "numeroResidencia"
> & {
  contrato: {
    status: TProject["contrato"]["status"];
    dataAssinatura: TProject["contrato"]["dataAssinatura"];
  };
  sistema: {
    potPico: TProject["sistema"]["potPico"];
    valorProjeto: TProject["sistema"]["valorProjeto"];
    inversor: TProject["sistema"]["inversor"];
    qtdeModulos: TProject["sistema"]["qtdeModulos"];
  };
  pagamento: {
    forma: TProject["pagamento"]["forma"];
    credor: TProject["pagamento"]["credor"];
    dataRecebimento: TProject["pagamento"]["dataRecebimento"];
  };
  obra: {
    entrada: TProject["obra"]["entrada"];
    saida: TProject["obra"]["saida"];
    responsaveis: TProject["obra"]["responsaveis"];
  };
};
export type TProjectResumeDTO = TProjectResume & { _id: string };

export const ProjectResumeProjection = {
  _id: 1,
  qtde: 1,
  nomeDoContrato: 1,
  tipoDeServico: 1,
  codigoSVB: 1,
  canalVenda: 1,
  telefone: 1,
  email: 1,
  cpf_cnpj: 1,
  vendedor: 1,
  insider: 1,
  idProjetoCRM: 1,
  etiquetas: 1,
  cep: 1,
  uf: 1,
  cidade: 1,
  bairro: 1,
  logradouro: 1,
  numeroResidencia: 1,
  "contrato.status": 1,
  "contrato.dataAssinatura": 1,
  "sistema.potPico": 1,
  "sistema.valorProjeto": 1,
  "sistema.inversor": 1,
  "sistema.qtdeModulos": 1,
  "pagamento.forma": 1,
  "pagamento.credor": 1,
  "pagamento.dataRecebimento": 1,
  "obra.entrada": 1,
  "obra.saida": 1,
  "obra.responsaveis": 1,
};

export type TProjectComissionSimplified = Pick<
  TProject,
  | "qtde"
  | "nomeDoContrato"
  | "codigoSVB"
  | "uf"
  | "cidade"
  | "vendedor"
  | "tipoDeServico"
  | "comissoes"
  | "canalVenda"
  | "insider"
  | "idProjetoCRM"
> & {
  contrato: {
    dataAssinatura: TProject["contrato"]["dataAssinatura"];
  };
  pagamento: {
    dataRecebimento: TProject["pagamento"]["dataRecebimento"];
  };
  sistema: {
    potPico: TProject["sistema"]["potPico"];
    valorProjeto: TProject["sistema"]["valorProjeto"];
  };
  padrao: {
    valor: TProject["padrao"]["valor"];
  };
  estruturaPersonalizada: {
    valor: TProject["estruturaPersonalizada"]["valor"];
  };
  oem: {
    valor: TProject["oem"]["valor"];
  };
  seguro: {
    valor: TProject["seguro"]["valor"];
  };
  compra: {
    dataPagamento: TProject["compra"]["dataPagamento"];
  };
};
export const ProjectComissionSimplifiedProjection = {
  qtde: 1,
  nomeDoContrato: 1,
  codigoSVB: 1,
  uf: 1,
  cidade: 1,
  vendedor: 1,
  tipoDeServico: 1,
  "contrato.dataAssinatura": 1,
  comissoes: 1,
  "pagamento.dataRecebimento": 1,
  "sistema.potPico": 1,
  "sistema.valorProjeto": 1,
  "padrao.valor": 1,
  "estruturaPersonalizada.valor": 1,
  "oem.valor": 1,
  "compra.dataPagamento": 1,
  canalVenda: 1,
  insider: 1,
  idProjetoCRM: 1,
};

const PersonalizedFieldFilters = z.enum(
  [
    "contrato.dataAssinatura",
    "homologacao.acesso.dataSolicitacao",
    "homologacao.acesso.dataResposta",
    "compra.dataPagamento",
    "compra.dataPedido",
    "compra.previsaoEntrega",
    "compra.dataEntrega",
    "obra.saida",
    "homologacao.vistoria.dataSolicitacao",
    "homologacao.vistoria.dataEfetivacao",
    "manutencoes.dataEfetivacao",
  ],
  {
    error: zodTypeError({ required: "Filtro de campo de período não informado.", invalidType: "Tipo não válido para o campo de filtro de período." }),
  },
);

export const PersonalizedFiltersSchema = z.object({
  name: z.string({
    error: zodTypeError({ required: "Filtro do nome do contrato não informado.", invalidType: "Tipo não válido para o filtro de nome do contrato." }),
  }),
  payerName: z.string({
    error: zodTypeError({ required: "Filtro do nome do contrato não informado.", invalidType: "Tipo não válido para o filtro de nome do contrato." }),
  }),
  period: z.object({
    after: z
      .string({
        error: zodTypeError({ required: "Filtro de depois de não informado.", invalidType: "Tipo não válido para o filtro de depois de." }),
      })
      .optional()
      .nullable(),
    before: z
      .string({
        error: zodTypeError({ required: "Filtro de antes de não informado.", invalidType: "Tipo não válido para o filtro de antes de." }),
      })
      .optional()
      .nullable(),
    field: PersonalizedFieldFilters.optional().nullable(),
  }),
  state: z.array(
    z.string({
      error: zodTypeError({ required: "Estado de filtro não informada.", invalidType: "Tipo não válido para estado de filtro." }),
    }),
    {
      error: zodTypeError({ required: "Lista de estados de filtro não informada.", invalidType: "Tipo não válido para lista de estados de filtro." }),
    },
  ),
  city: z.array(
    z.string({
      error: zodTypeError({ required: "Cidade de filtro não informada.", invalidType: "Tipo não válido para cidade de filtro." }),
    }),
    {
      error: zodTypeError({ required: "Lista de cidades de filtro não informada.", invalidType: "Tipo não válido para lista de cidades de filtro." }),
    },
  ),
  tagIds: z.array(
    z.string({
      error: zodTypeError({ required: "ID da tag não informado.", invalidType: "Tipo não válido para ID da tag." }),
    }),
    {
      error: zodTypeError({ required: "Lista de IDs de tags não informada.", invalidType: "Tipo não válido para lista de IDs de tags." }),
    },
  ),
  neighborhood: z.string({
    error: zodTypeError({ required: "Filtro por bairro não informado.", invalidType: "Tipo não válido para filtro por bairro." }),
  }),
  address: z.string({
    error: zodTypeError({ required: "Filtro por endereço não informado.", invalidType: "Tipo não válido para filtro por endereço." }),
  }),
  serviceType: z.array(
    z.string({
      error: zodTypeError({ required: "Tipo de serviço de filtro não informada.", invalidType: "Tipo não válido para tipo de serviço de filtro." }),
    }),
    {
      error: zodTypeError({ required: "Lista de tipos de serviço de filtro não informada.", invalidType: "Tipo não válido para lista de tipos de serviço de filtro." }),
    },
  ),
  seller: z.array(
    z.string({
      error: zodTypeError({ required: "Vendedor de filtro não informada.", invalidType: "Tipo não válido para vendedor de filtro." }),
    }),
    {
      error: zodTypeError({ required: "Lista de vendedores de filtro não informada.", invalidType: "Tipo não válido para lista de vendedores de filtro." }),
    },
  ),
  insider: z.array(
    z.string({
      error: zodTypeError({ required: "SDR de filtro não informada.", invalidType: "Tipo não válido para SDR de filtro." }),
    }),
    {
      error: zodTypeError({ required: "Lista de SDRs de filtro não informada.", invalidType: "Tipo não válido para lista de SDRs de filtro." }),
    },
  ),
  technicalTeam: z.array(
    z.string({
      error: zodTypeError({ required: "Equipe técnica de filtro não informada.", invalidType: "Tipo não válido para equipe técnica de filtro." }),
    }),
    {
      error: zodTypeError({ required: "Lista de equipes técnicas de filtro não informada.", invalidType: "Tipo não válido para lista de equipes técnicas de filtro." }),
    },
  ),
  acquisitionChannel: z.array(
    z.string({
      error: zodTypeError({ required: "Canal de aquisição de filtro não informada.", invalidType: "Tipo não válido para canal de aquisição de filtro." }),
    }),
    {
      error: zodTypeError({ required: "Lista de canais de aquisição de filtro não informada.", invalidType: "Tipo não válido para lista de canais de aquisição de filtro." }),
    },
  ),
  modulesQty: z.object({
    greater: z
      .number({ error: zodTypeError({ invalidType: "Tipo não válido para o filtro de módulos maior que." }) })
      .optional()
      .nullable(),
    less: z
      .number({ error: zodTypeError({ invalidType: "Tipo não válido para o filtro de módulos menor que." }) })
      .optional()
      .nullable(),
  }),
});
export type TPersonalizedProjectsFilter = z.infer<typeof PersonalizedFiltersSchema>;

export const QueryVinculationProjectsFiltersSchema = z.object({
  // Busca vazia é válida: o seletor de projetos abre já listando os mais recentes.
  search: z
    .string({
      error: zodTypeError({ invalidType: "Tipo não válido para o filtro de pesquisa." }),
    })
    .default(""),
  page: z
    .number({ error: zodTypeError({ invalidType: "Tipo não válido para o parâmetro de paginação." }) })
    .int("O parâmetro de paginação deve ser um número inteiro.")
    .min(1, "O parâmetro de paginação deve ser maior ou igual a 1.")
    .default(1),
});

export type TQueryVinculationProjectsFilter = z.infer<typeof QueryVinculationProjectsFiltersSchema>;
// Payload enviado pelo client — `search` e `page` são opcionais por conta dos defaults do schema.
export type TQueryVinculationProjectsFilterInput = z.input<
  typeof QueryVinculationProjectsFiltersSchema
>;
export type TVinculationProjectsByFiltersResult = {
  projects: TProjectDTODBSimplified[];
  projectsMatched: number;
  totalPages: number;
};
const Comissions = z.array(
  z.object({
    comissionado: z.object({
      idCRM: z.string(),
      nome: z.string(),
      avatar_url: z.string().optional().nullable(),
    }),
    valor: z.number().optional().nullable(),
    dataPagamento: z.string().datetime().optional(),
  }),
);
