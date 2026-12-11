import type { TInternalEmailInput } from "@/pages/api/integracao/email";
import axios from "axios";

export async function sendEmail(input: TInternalEmailInput) {
	await axios.post("/api/integracao/email", input);
	return "Email enviado com sucesso !";
}
