import { ObjectId } from "mongodb";
import { z } from "zod";
import { zodTypeError } from "@/lib/zod-errors";

export const MongoDbIdSchema = z
	.string({ error: zodTypeError({ required: "ID inválido ou não fornecido.", invalidType: "ID inválido ou não fornecido." }) })
	.refine((v) => ObjectId.isValid(v), { message: "ID inválido ou não fornecido." })
	.transform((v) => new ObjectId(v));
