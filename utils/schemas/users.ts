import z from "zod";
import { zodTypeError } from "@/lib/zod-errors";
export const AuthorSchema = z.object({
	id: z.string({ error: zodTypeError({ required: "ID de referência do autor não fornecido.", invalidType: "Tipo não válido para o ID do autor." }) }),
	nome: z.string({ error: zodTypeError({ required: "Nome do autor não fornecido.", invalidType: "Tipo não válido para o nome do autor." }) }),
	avatar_url: z.string({ error: zodTypeError({ invalidType: "Avatar do autor não fornecido." }) }).optional().nullable(),
});

const PermissionsSchema = z.object({
	usuarios: z.object({
		escopo: z.array(z.string()).optional().nullable(),
		visualizar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização de usuários não informada.", invalidType: "Tipo não válido para permissão de visualização de usuários." }),
		}),
		editar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de edição de usuários não informada.", invalidType: "Tipo não válido para permissão de edição de usuários." }),
		}),
		criar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de criação de usuários não informada.", invalidType: "Tipo não válido para permissão de criação de usuários." }),
		}),
	}),
	comercial: z.object({
		visualizar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização comercial não informada.", invalidType: "Tipo não válido para permissão de visualização comercial." }),
		}),
		editar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de edição comercial não informada.", invalidType: "Tipo não válido para permissão de edição comercial." }),
		}),
	}),
	posVenda: z.object({
		visualizar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização pós-venda não informada.", invalidType: "Tipo não válido para permissão de visualização pós-venda." }),
		}),
		editar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de edição pós-venda não informada.", invalidType: "Tipo não válido para permissão de edição pós-venda." }),
		}),
	}),
	suprimentos: z.object({
		visualizar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização de suprimentos não informada.", invalidType: "Tipo não válido para permissão de visualização de suprimentos." }),
		}),
		editar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de edição de suprimentos não informada.", invalidType: "Tipo não válido para permissão de edição de suprimentos." }),
		}),
	}),
	engenharia: z.object({
		visualizar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização de engenharia não informada.", invalidType: "Tipo não válido para permissão de visualização de engenharia." }),
		}),
		editar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de edição de engenharia não informada.", invalidType: "Tipo não válido para permissão de edição de engenharia." }),
		}),
	}),
	execucao: z.object({
		visualizar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização de obras não informada.", invalidType: "Tipo não válido para permissão de visualização de obras." }),
		}),
		editar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de edição de obras não informada.", invalidType: "Tipo não válido para permissão de edição de obras." }),
		}),
	}),
	suporte: z.object({
		visualizar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização de suporte não informada.", invalidType: "Tipo não válido para permissão de visualização de suporte." }),
		}),
		editar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de edição de suporte não informada.", invalidType: "Tipo não válido para permissão de edição de suporte." }),
		}),
	}),
	administrativo: z.object({
		visualizar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização de administrativo não informada.", invalidType: "Tipo não válido para permissão de visualização de administrativo." }),
		}),
		editar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de edição de administrativo não informada.", invalidType: "Tipo não válido para permissão de edição de administrativo." }),
		}),
	}),
	financeiro: z.object({
		visualizar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização de financeiro não informada.", invalidType: "Tipo não válido para permissão de visualização de financeiro." }),
		}),
		editar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de edição de financeiro não informada.", invalidType: "Tipo não válido para permissão de edição de financeiro." }),
		}),
	}),
	recursosHumanos: z.object({
		visualizar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização de recursos humanos não informada.", invalidType: "Tipo não válido para permissão de visualização de recursos humanos." }),
		}),
		editar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de edição de recursos humanos não informada.", invalidType: "Tipo não válido para permissão de edição de recursos humanos." }),
		}),
	}),
	ordensDeServico: z.object({
		visualizar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização de ordens de serviço não informada.", invalidType: "Tipo não válido para permissão de visualização de ordens de serviço." }),
		}),
		editar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de edição de ordens de serviço não informada.", invalidType: "Tipo não válido para permissão de edição de ordens de serviço." }),
		}),
		criar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de criação de ordens de serviço não informada.", invalidType: "Tipo não válido para permissão de criação de ordens de serviço." }),
		}),
	}),
	certificacoes: z.object({
		visualizar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização de certificações não informada.", invalidType: "Tipo não válido para permissão de visualização de certificações." }),
		}),
		editar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de edição de certificações não informada.", invalidType: "Tipo não válido para permissão de edição de certificações." }),
		}),
		criar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de criação de certificações não informada.", invalidType: "Tipo não válido para permissão de criação de certificações." }),
		}),
	}),
	chats: z.object({
		visualizar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização de chats não informada.", invalidType: "Tipo não válido para permissão de visualização de chats." }),
		}),
		enviarMensagens: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de envio de mensagens não informada.", invalidType: "Tipo não válido para permissão de envio de mensagens." }),
		}),
	}),
	almoxarifado: z.object({
		visualizar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização de almoxarifado não informada.", invalidType: "Tipo não válido para permissão de visualização de almoxarifado." }),
		}),
		editar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de edição de almoxarifado não informada.", invalidType: "Tipo não válido para permissão de edição de almoxarifado." }),
		}),
		criar: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de criação de almoxarifado não informada.", invalidType: "Tipo não válido para permissão de criação de almoxarifado." }),
		}),
	}),
	gestao: z.object({
		visualizarResultados: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de visualização de resultados.", invalidType: "Tipo não válido para permissão de visualização de resultados." }),
		}),
		restringirProjetos: z.boolean({
			error: zodTypeError({ required: "Ativação da permissão de restrição de projetos.", invalidType: "Tipo não válido para permissão de restrição de projetos." }),
		}),
	}),
});

const PositionSchema = z.object({
	cargo: z
		.string({ error: zodTypeError({ required: "Nome do cargo não informado.", invalidType: "Tipo não válido para o nome do cargo." }) })
		.min(2, "Cargo deve possuir ao menos duas letras."),
	cbo: z.string({ error: zodTypeError({ required: "CBO do cargo não informado.", invalidType: "Tipo não válido para o CBO do cargo." }) }),
	dataInicio: z
		.string({ error: zodTypeError({ required: "Data de início do cargo não informada.", invalidType: "Tipo não válido para a data de início do cargo." }) })
		.datetime({ message: "Formato inválido para data de início do cargo." }),
	dataFinal: z
		.string({
			error: zodTypeError({ required: "Data de fim do cargo não informada.", invalidType: "Tipo não válido para a data de fim do cargo." }),
		})
		.datetime({ message: "Formato inválido para data de fim do cargo." })
		.optional()
		.nullable(),
});
export type TCorporatePosition = z.infer<typeof PositionSchema>;
const WorkingHoursSchema = z.object({
	horarioInicio: z.string({ error: zodTypeError({ required: "Horário de início não informado.", invalidType: "Tipo não válido para horário de início." }) }),
	horarioFinal: z.string({
		error: zodTypeError({ required: "Horário de conclusão não informado.", invalidType: "Tipo não válido para horário de conclusão." }),
	}),
});

export type TWorkingHours = z.infer<typeof WorkingHoursSchema>;
const AuxiliarContactSchema = z.object({
	nome: z.string({ error: zodTypeError({ required: "Nome do contato auxiliar não informado.", invalidType: "Tipo não válido para nome do contato auxiliar." }) }),
	grau: z.string({ error: zodTypeError({ required: "Grau do contato auxiliar não informado.", invalidType: "Grau não válido para nome do contato auxiliar." }) }),
	telefone: z.string({
		error: zodTypeError({ required: "Telefone do contato auxiliar não informado.", invalidType: "Tipo não válido para telefone do contato auxiliar." }),
	}),
});
export type TEmployeeAuxiliarContact = z.infer<typeof AuxiliarContactSchema>;
export const GeneralUserSchema = z.object({
	acessoAtivo: z.boolean(),
	colaboradorAtivo: z.boolean(),
	nome: z.string(),
	usuario: z.string(),
	email: z.string(),
	telefone: z.string(),
	senha: z.string(),
	avatar_url: z.string().optional().nullable(),
	visualizacao: z.object({
		tipo: z.enum(["OPERACIONAL", "EXECUÇÃO", "VENDAS"]).optional().nullable(),
		referencia: z.string().optional().nullable(),
	}),
	permissoes: PermissionsSchema,
	empresaVinculada: z.string(),
	dataNascimento: z.string().optional().nullable(),
	localNascimento: z.string(),
	nacionalidade: z.string(),
	estadoCivil: z.string(),
	grauInstrucao: z.string(),
	tituloEleitor: z.string(),
	carteiraTrabalho: z.object({
		pisPaseb: z.string(),
		numero: z.string(),
		serie: z.string(),
	}),
	rg: z.string(),
	cpf: z.string(),
	carteiraTransito: z.object({
		numero: z.string(),
		dataVencimento: z.string().optional().nullable(),
	}),
	qtdeFilhos: z.number(),
	localizacao: z.object({
		cep: z.string().optional().nullable(),
		uf: z.string().optional().nullable(),
		cidade: z.string().optional().nullable(),
		bairro: z.string(),
		endereco: z.string(),
		numeroOuIdentificador: z.string(),
	}),
	dataAdmissao: z.string().datetime().optional().nullable(),
	cargos: z.array(PositionSchema),
	salarioBase: z.number(),
	horariosTrabalho: z.array(WorkingHoursSchema),
	contatosAuxiliares: z.array(AuxiliarContactSchema),
	autor: AuthorSchema,
	dataInsercao: z.string().datetime(),
});

export const InsertUserSchema = z.object({
	acessoAtivo: z.boolean({ error: zodTypeError({ required: "Liberação de acesso não informada.", invalidType: "Tipo não válido para liberação de acesso." }) }),
	colaboradorAtivo: z.boolean({
		error: zodTypeError({ required: "Ativação do colaborador não informada.", invalidType: "Tipo não válido para ativação do colaborador." }),
	}),

	nome: z.string({ error: zodTypeError({ required: "Nome do colaborador não informado.", invalidType: "Tipo não válido para nome do colaborador." }) }),
	usuario: z.string({ error: zodTypeError({ required: "Usuário do colaborador não informado.", invalidType: "Tipo não válido para usuário do colaborador." }) }),
	email: z.string({ error: zodTypeError({ required: "Email do colaborador não informado.", invalidType: "Email não válido para nome do colaborador." }) }),
	telefone: z.string({
		error: zodTypeError({ required: "Telefone do colaborador não informado.", invalidType: "Telefone não válido para nome do colaborador." }),
	}),
	senha: z.string({
		error: zodTypeError({ required: "Senha de acesso do colaborador não informado.", invalidType: "Tipo não válido para senha de acesso do colaborador." }),
	}),
	avatar_url: z
		.string({ error: zodTypeError({ required: "Avatar do colaborador não informado.", invalidType: "Tipo não válido para avatar do colaborador." }) })
		.optional()
		.nullable(),
	visualizacao: z.object({
		tipo: z
			.enum(["OPERACIONAL", "EXECUÇÃO", "VENDAS"], {
				error: zodTypeError({ required: "Tipo da visualização não informada.", invalidType: "Tipo não válido para o tipo de visualização do usuário." }),
			})
			.optional()
			.nullable(),
		referencia: z
			.string({
				error: zodTypeError({ required: "Referência da visualização não informada.", invalidType: "Tipo não válido para a referência da visualização." }),
			})
			.optional()
			.nullable(),
	}),
	permissoes: PermissionsSchema,
	empresaVinculada: z.string({
		error: zodTypeError({ required: "Empresa ao qual o colaborador está vinculado não informada.", invalidType: "Tipo não válido para a empresa de vinculação do colaborador." }),
	}),
	dataNascimento: z
		.string({
			error: zodTypeError({ required: "Data de nascimento do colaborador não informado.", invalidType: "Tipo não válido para data de nascimento do colaborador." }),
		})
		.optional()
		.nullable(),
	localNascimento: z.string({
		error: zodTypeError({ required: "Local de nascimento do colaborador não informado.", invalidType: "Tipo não válido para local de nascimento do colaborador." }),
	}),
	nacionalidade: z.string({
		error: zodTypeError({ required: "Nacionalidade do colaborador não informado.", invalidType: "Tipo não válido para nacionalidade do colaborador." }),
	}),
	estadoCivil: z.string({ error: zodTypeError({ required: "Nome do colaborador não informado.", invalidType: "Tipo não válido para nome do colaborador." }) }),
	grauInstrucao: z.string({
		error: zodTypeError({ required: "Grau de instrução do colaborador não informado.", invalidType: "Tipo não válido para grau de instrução do colaborador." }),
	}),
	tituloEleitor: z.string({
		error: zodTypeError({ required: "Titulo de eleitor do colaborador não informado.", invalidType: "Tipo não válido para titulo de eleitor do colaborador." }),
	}),
	carteiraTrabalho: z.object({
		pisPaseb: z.string({
			error: zodTypeError({ required: "PIS/Paseb do colaborador não informado.", invalidType: "Tipo não válido para PIS/Paseb do colaborador." }),
		}),
		numero: z.string({
			error: zodTypeError({ required: "Número da carteira de trabalho do colaborador não informado.", invalidType: "Tipo não válido para número da carteira de trabalho do colaborador." }),
		}),
		serie: z.string({
			error: zodTypeError({ required: "Número de série da carteira de trabalho do colaborador não informado.", invalidType: "Tipo não válido para número de série da carteira de trabalho do colaborador." }),
		}),
	}),
	rg: z.string({
		error: zodTypeError({ required: "RG do colaborador não informado.", invalidType: "Tipo não válido para RG do colaborador." }),
	}),
	cpf: z.string({
		error: zodTypeError({ required: "CPF do colaborador não informado.", invalidType: "Tipo não válido para CPF do colaborador." }),
	}),
	carteiraTransito: z.object({
		numero: z.string({
			error: zodTypeError({ required: "Número da carteira de trânsito do colaborador não informado.", invalidType: "Tipo não válido para número da carteira de trânsito do colaborador." }),
		}),
		dataVencimento: z
			.string({
				error: zodTypeError({ required: "Data de vencimento da carteira de trabalho do colaborador não informada.", invalidType: "Tipo não válido para data de vencimento da carteira de trabalho do colaborador." }),
			})
			.optional()
			.nullable(),
	}),
	qtdeFilhos: z.number({
		error: zodTypeError({ required: "Quantidade de filhos do colaborador não informada.", invalidType: "Tipo não válido para quantidade de filhos do colaborador." }),
	}),
	localizacao: z.object({
		cep: z
			.string({
				error: zodTypeError({ required: "CEP do colaborador não informado.", invalidType: "Tipo não válido para CEP do colaborador." }),
			})
			.optional()
			.nullable(),
		uf: z
			.string({
				error: zodTypeError({ required: "UF de endereço do colaborador não informado.", invalidType: "Tipo não válido para UF de endereço do colaborador." }),
			})
			.optional()
			.nullable(),
		cidade: z
			.string({
				error: zodTypeError({ required: "Cidade de endereço do colaborador não informado.", invalidType: "Tipo não válido para cidade de endereço do colaborador." }),
			})
			.optional()
			.nullable(),
		bairro: z.string({
			error: zodTypeError({ required: "Bairro de endereço do colaborador não informado.", invalidType: "Tipo não válido para bairro de endereço do colaborador." }),
		}),
		endereco: z.string({
			error: zodTypeError({ required: "Logradouro de endereço do colaborador não informado.", invalidType: "Tipo não válido para logradouro de endereço do colaborador." }),
		}),
		numeroOuIdentificador: z.string({
			error: zodTypeError({ required: "Número de endereço do colaborador não informado.", invalidType: "Tipo não válido para número de endereço do colaborador." }),
		}),
	}),
	dataAdmissao: z
		.string({
			error: zodTypeError({ required: "Data de admissão do colaborador não informado.", invalidType: "Tipo não válido para data de admissão do colaborador." }),
		})
		.datetime({ message: "Formato inválido para data de admissão." })
		.optional()
		.nullable(),
	cargos: z.array(PositionSchema),
	salarioBase: z.number({
		error: zodTypeError({ required: "Salário base do colaborador não informado.", invalidType: "Tipo não válido para salário base do colaborador." }),
	}),
	horariosTrabalho: z.array(WorkingHoursSchema),
	contatosAuxiliares: z.array(AuxiliarContactSchema),
	autor: AuthorSchema,
	dataInsercao: z
		.string({ error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo não válido para a data de inserção." }) })
		.datetime(),
});

export type TEmployee = z.infer<typeof GeneralUserSchema>;
export type TEmployeeDTO = TEmployee & { _id: string };

export type TUser = Pick<
	TEmployee,
	| "acessoAtivo"
	| "nome"
	| "usuario"
	| "email"
	| "telefone"
	| "cpf"
	| "dataNascimento"
	| "avatar_url"
	| "visualizacao"
	| "permissoes"
	| "empresaVinculada"
	| "cargos"
	| "dataInsercao"
	| "autor"
>;
export type TUserDTO = Pick<
	TEmployeeDTO,
	| "acessoAtivo"
	| "_id"
	| "nome"
	| "usuario"
	| "email"
	| "telefone"
	| "cpf"
	| "dataNascimento"
	| "avatar_url"
	| "visualizacao"
	| "permissoes"
	| "empresaVinculada"
	| "cargos"
	| "dataInsercao"
	| "autor"
>;

// Generate all permissions keys for UI/roles based on PermissionsSchema pattern
export const UserPermissionsOptions = [
	"usuarios.visualizar",
	"usuarios.editar",
	"usuarios.criar",
	"comercial.visualizar",
	"comercial.editar",
	"posVenda.visualizar",
	"posVenda.editar",
	"suprimentos.visualizar",
	"suprimentos.editar",
	"engenharia.visualizar",
	"engenharia.editar",
	"execucao.visualizar",
	"execucao.editar",
	"suporte.visualizar",
	"suporte.editar",
	"administrativo.visualizar",
	"administrativo.editar",
	"financeiro.visualizar",
	"financeiro.editar",
	"recursosHumanos.visualizar",
	"recursosHumanos.editar",
	"ordensDeServico.visualizar",
	"ordensDeServico.editar",
	"ordensDeServico.criar",
	"certificacoes.visualizar",
	"certificacoes.editar",
	"certificacoes.criar",
	"chats.visualizar",
	"chats.enviarMensagens",
	"almoxarifado.visualizar",
	"almoxarifado.editar",
	"almoxarifado.criar",
	"gestao.visualizarResultados",
	"gestao.restringirProjetos",
];
