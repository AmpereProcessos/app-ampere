import { ObjectId } from "mongodb";
import { z } from "zod";
import { AuthorSchema } from "./user.schema";
import { zodTypeError } from "@/lib/zod-errors";

export const FractionnementItemSchema = z.object({
	porcentagem: z.number({
		error: zodTypeError({ required: "Porcentagem do item de fracionamento não informada.", invalidType: "Tipo não válido para porcentagem do item de fracionamento." }),
	}),
	metodo: z.string({
		error: zodTypeError({ required: "Método do item de fracionamento não informado.", invalidType: "Tipo não válido para o método do item de fracionamento." }),
	}),
	maximoParcelas: z.number({
		error: zodTypeError({ required: "Número máximo de parcelas do item de fracionamento não informado.", invalidType: "Tipo não válido para o número máximo de parcelas do item de fracionamento." }),
	}),
	parcelas: z
		.number({
			error: zodTypeError({ required: "Número de parcelas do item de fracionamento não informado.", invalidType: "Tipo não válido para o número de parcelas do item de fracionamento." }),
		})
		.optional()
		.nullable(),
	taxaUnica: z.number({
		error: zodTypeError({ required: "Taxa única do item de fracionamento não informada.", invalidType: "Tipo não válido para a taxa única do item de fracionamento." }),
	}),
	taxaJuros: z.number({
		error: zodTypeError({ required: "Taxa de juros do item de fracionamento não informada.", invalidType: "Tipo não válido para a taxa de juros do item de fracionamento." }),
	}),
	modalidade: z
		.union([z.literal("SIMPLES"), z.literal("COMPOSTOS")])
		.nullable()
		.optional(),
});
export type TFractionnementItem = z.infer<typeof FractionnementItemSchema>;
const GeneralPaymentMethodSchema = z.object({
	nome: z.string(),
	ativo: z.boolean(),
	descricao: z.string(),
	idParceiro: z.string().optional().nullable(),
	fracionamento: z.array(FractionnementItemSchema),
	autor: AuthorSchema,
	dataInsercao: z.string().datetime(),
});

export const InsertPaymentMethodSchema = z.object({
	nome: z
		.string({
			error: zodTypeError({ required: "Nome da metodologia de pagamento não informado.", invalidType: "Tipo não válido para o nome da metodologia de pagamento." }),
		})
		.min(2, "Por favor, dê um título de ao menos 2 letras para o método de pagamento."),
	ativo: z.boolean({
		error: zodTypeError({ required: "Estado de ativação do método não informado.", invalidType: "Tipo não válido para o estado de ativação do método." }),
	}),
	idParceiro: z
		.string({ error: zodTypeError({ required: "Referência a parceiro não informada.", invalidType: "Tipo não válido para referência a parceiro." }) })
		.optional()
		.nullable(),
	descricao: z.string({
		error: zodTypeError({ required: "Descrição da metodologia de pagamento não informada.", invalidType: "Tipo não válido para a descrição da metodologia de pagamento." }),
	}),
	fracionamento: z.array(FractionnementItemSchema).min(1, "Adicione ao menos um item de fracionamento."),
	autor: AuthorSchema,
	dataInsercao: z
		.string({ error: zodTypeError({ required: "Data de inserção do método não informada.", invalidType: "Tipo não válido para data de inserção do método." }) })
		.datetime(),
});

const PaymentMethodEntitySchema = z.object({
	_id: z.instanceof(ObjectId),
	ativo: z.boolean(),
	descricao: z.string(),
	idParceiro: z.string().optional().nullable(),
	fracionamento: z.array(FractionnementItemSchema),
	autor: AuthorSchema,
	dataInsercao: z.string().datetime(),
});

export type TPaymentMethod = z.infer<typeof GeneralPaymentMethodSchema>;

export type TPaymentMethodEntity = z.infer<typeof PaymentMethodEntitySchema>;

export type TPaymentMethodDTO = TPaymentMethod & { _id: string };
