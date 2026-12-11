import resend from "@/lib/integrations/resend";
import type { ReactElement } from "react";
import { render } from "react-email";

export const INTERNAL_EMAIL_SENDER = "Notificações Internas <notifications@ampereenergias.com.br>";

type SendTemplatedEmailParams = {
	to: string[];
	cc?: string[];
	subject: string;
	template: ReactElement;
};

/** Renderiza o template React Email (HTML + texto puro) e envia pelo Resend. */
export async function sendTemplatedEmail({ to, cc, subject, template }: SendTemplatedEmailParams) {
	const [html, text] = await Promise.all([render(template), render(template, { plainText: true })]);
	const { data, error } = await resend.emails.send({
		from: INTERNAL_EMAIL_SENDER,
		to,
		cc: cc && cc.length > 0 ? cc : undefined,
		subject,
		html,
		text,
	});
	if (error) throw new Error(`Resend: ${error.message}`);
	return data;
}
