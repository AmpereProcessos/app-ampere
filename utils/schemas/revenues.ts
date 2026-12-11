import { ObjectId } from "mongodb";
import { z } from "zod";
import type { TProject, TProjectDTO } from "./projects";
import { AuthorSchema } from "./users";
import { zodTypeError } from "@/lib/zod-errors";

export const RevenueReceiptItemSchema = z.object({
	titulo: z.string({ error: zodTypeError({ required: "Titulo do recebimento não informado.", invalidType: "Tipo não válido para o titulo do recebimento." }) }),
	valor: z
		.number({ error: zodTypeError({ required: "Valor do recebimento não informado.", invalidType: "Tipo não válido para o valor do recebimento." }) })
		.optional()
		.nullable(),
	porcentagem: z.number({
		error: zodTypeError({ required: "Porcentagem do recebimento não informada.", invalidType: "Tipo não válido para a porcentagem do recebimento." }),
	}),
	dataPrevisaoRecebimento: z
		.string({ error: zodTypeError({ required: "Previsão de recebimento não informada", invalidType: "Tipo não válido para a previsão de recebimento." }) })
		.datetime({ message: "Tipo não válido para a previsão de recebimento." }),
	dataRecebimento: z
		.string({ error: zodTypeError({ invalidType: "Tipo não válido para a previsão de recebimento." }) })
		.datetime({ message: "Tipo não válido para a previsão de recebimento." })
		.optional()
		.nullable(),
});

export const GeneralRevenueSchema = z.object({
	nome: z
		.string({ error: zodTypeError({ required: "Nome da receita não informada.", invalidType: "Tipo não o nome da receita." }) })
		.min(5, "Preencha um nome de ao menos 5 caracteres."),
	tipo: z.string({ error: zodTypeError({ required: "Tipo da receita não informada.", invalidType: "Tipo não válido para o tipo da receita." }) }),
	autor: AuthorSchema,
	projeto: z.object({
		id: z.string({ error: zodTypeError({ required: "ID do projeto não informado.", invalidType: "Tipo não válido para o ID do projeto." }) }).optional().nullable(),
		nome: z
			.string({ error: zodTypeError({ required: "Nome do projeto não informado.", invalidType: "Tipo não válido para o nome do projeto." }) })
			.optional()
			.nullable(),
		identificador: z
			.union([
				z.string({
					error: zodTypeError({ required: "Identificador do projeto não informado.", invalidType: "Tipo não válido para o identificador do projeto." }),
				}),
				z.number({
					error: zodTypeError({ required: "Identificador do projeto não informado.", invalidType: "Tipo não válido para o identificador do projeto." }),
				}),
			])
			.optional()
			.nullable(),
	}),
	total: z.number({ error: zodTypeError({ required: "Total da receita não informado." }) }).min(0, "Valor de receita inválido."),
	metodo: z.string({ error: zodTypeError({ required: "Método de recebimento não informado.", invalidType: "Tipo não válido para o método de recebimento." }) }),
	efetivacao: z.object({
		efetivado: z
			.boolean({ error: zodTypeError({ required: "Status de efetivação não informado.", invalidType: "Tipo não válido para o status de efetivação." }) })
			.optional()
			.nullable(),
		data: z
			.string({ error: zodTypeError({ required: "Data de efetivação não informada.", invalidType: "Tipo não válido para a data de efetivação." }) })
			.datetime()
			.optional()
			.nullable(),
	}),
	fracionamento: z.array(RevenueReceiptItemSchema),
	idContaAzulVenda: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para ID de referência da venda em Conta Azul." }) }).optional().nullable(),
	idContaAzulCliente: z.string({ error: zodTypeError({ invalidType: "Tipo não válido para ID de referência da cliente em Conta Azul." }) }).optional().nullable(),
	idContaAzulEventoFinanceiro: z
		.string({ error: zodTypeError({ invalidType: "Tipo não válido para ID de referência do evento financeiro em Conta Azul." }) })
		.optional()
		.nullable(),
	dataUltimaAtualizacaoContaAzul: z
		.string({ error: zodTypeError({ invalidType: "Tipo não válido para data da última sincronização com a Conta Azul." }) })
		.datetime({
			message: "Data da última sincronização com a Conta Azul inválida.",
		})
		.optional()
		.nullable(),
	dataEfetivacao: z
		.string({
			error: zodTypeError({ invalidType: "Tipo não válido para a data de efetivação/conclusão da receita." }),
		})
		.optional()
		.nullable(),
	dataInsercao: z
		.string({ error: zodTypeError({ required: "Data de inserção não informada.", invalidType: "Tipo não válido para a data de inserção." }) })
		.datetime(),
});

export type TRevenue = z.infer<typeof GeneralRevenueSchema>;
export type TRevenueSimplified = Pick<
	TRevenue,
	"nome" | "projeto" | "tipo" | "total" | "fracionamento" | "efetivacao" | "metodo" | "autor" | "dataInsercao"
>;
export type TRevenueDTO = TRevenue & { _id: string };
export type TRevenueSimplifiedDTO = TRevenueSimplified & { _id: string };

export type TReceiptUnwindSimplifiedDTO = {
	_id: string;
	nome: TRevenue["nome"];
	total: TRevenue["total"];
	metodo: TRevenue["metodo"];
	tipo: TRevenue["tipo"];
	fracionamento: TRevenue["fracionamento"][number];
	indexFracionamento: number;
};

export const RevenueSimplifiedProjection = {
	nome: 1,
	projeto: 1,
	tipo: 1,
	total: 1,
	"fracionamento.valor": 1,
	"fracionamento.porcentagem": 1,
	"fracionamento.dataRecebimento": 1,
	efetivacao: 1,
	metodo: 1,
	autor: 1,
	dataInsercao: 1,
};
export const RevenueQueryFilters = z.object({
	search: z.string({ error: zodTypeError({ required: "Filtro de pesquisa não informado.", invalidType: "Tipo não válido para o filtro de pesquisa." }) }),
	status: z.array(
		z.enum(["RECEBIDO", "RECEBIDO PARCIAL", "PENDENTE"], {
			error: zodTypeError({ required: "Status de filtro não informado.", invalidType: "Tipo não válido para status de filtro." }),
		}),
		{
			error: zodTypeError({ required: "Lista de status de filtro não informada.", invalidType: "Tipo não válido para a lista de status de filtro." }),
		},
	),
	types: z.array(z.string({ error: zodTypeError({ invalidType: "Tipo não válido para o tipo da receita." }) }), {
		error: zodTypeError({ required: "Lista de tipos da receita não informada.", invalidType: "Tipo não válido para lista de tipos da receita." }),
	}),
});
export type TRevenueQueryFilters = z.infer<typeof RevenueQueryFilters>;

export const RevenueProjectProjection = {
	nomeDoContrato: 1,
	cpf_cnpj: 1,
	inscricaoRural: 1,
	tipoDeServico: 1,
	telefone: 1,
	email: 1,
	cep: 1,
	uf: 1,
	cidade: 1,
	bairro: 1,
	logradouro: 1,
	numeroResidencia: 1,
	"pagamento.pagador": 1,
	"pagamento.contatoPagador": 1,
	"pagamento.cpf_cnpjPagador": 1,
	"pagamento.forma": 1,
	"pagamento.metodo": 1,
	"pagamento.credor": 1,
	"pagamento.credorNomeGerente": 1,
	"pagamento.credorContatoGerente": 1,
	"pagamento.negociacao": 1,
	produtos: 1,
	servicos: 1,
};
export type TRevenueProject = Pick<
	TProject,
	| "nomeDoContrato"
	| "cpf_cnpj"
	| "inscricaoRural"
	| "tipoDeServico"
	| "telefone"
	| "email"
	| "cep"
	| "uf"
	| "cidade"
	| "bairro"
	| "logradouro"
	| "numeroResidencia"
	| "produtos"
	| "servicos"
> & {
	pagamento: {
		forma: TProjectDTO["pagamento"]["forma"];
		metodo: TProjectDTO["pagamento"]["metodo"];
		pagador: TProjectDTO["pagamento"]["pagador"];
		contatoPagador: TProjectDTO["pagamento"]["contatoPagador"];
		cpf_cnpjPagador: TProjectDTO["pagamento"]["cpf_cnpjPagador"];
		credor: TProjectDTO["pagamento"]["credor"];
		credorNomeGerente: TProjectDTO["pagamento"]["credorNomeGerente"];
		credorContatoGerente: TProjectDTO["pagamento"]["credorContatoGerente"];
		negociacao: TProjectDTO["pagamento"]["negociacao"];
	};
};

export type TRevenueProjectDTO = TRevenueProject & { _id: string };

export type TRevenueWithProjectDTO = TRevenueDTO & { projetoDados: TRevenueProjectDTO | null };
