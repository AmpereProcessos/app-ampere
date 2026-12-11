type TZodTypeErrorMessages = {
	/** Mensagem quando o valor não foi informado (`undefined`). Equivale ao antigo `required_error` do Zod 3. */
	required?: string;
	/** Mensagem quando o valor tem o tipo errado. Equivale ao antigo `invalid_type_error` do Zod 3. */
	invalidType?: string;
};

/**
 * Reproduz no Zod 4 o comportamento de `required_error`/`invalid_type_error` do Zod 3:
 * só personaliza erros de tipo do próprio schema e devolve `undefined` nos demais,
 * deixando o Zod usar a mensagem padrão (ou a definida em `.min()`, `.max()` etc.).
 */
export function zodTypeError({ required, invalidType }: TZodTypeErrorMessages) {
	return (issue: { code?: string; input?: unknown }) => {
		// No Zod 4, `z.enum` reporta valor ausente como `invalid_value`, não `invalid_type`.
		if (issue.input === undefined) return required;
		if (issue.code === "invalid_type") return invalidType;
		// No Zod 3, um `z.enum` que recebia algo que não é string gerava `invalid_type`.
		if (issue.code === "invalid_value" && typeof issue.input !== "string") return invalidType;
		return undefined;
	};
}
