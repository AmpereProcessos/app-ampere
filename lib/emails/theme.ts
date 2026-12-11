// Tokens da marca (DESIGN.md) adaptados para e-mail: tudo inline e com fontes de fallback,
// porque a maioria dos clientes (Gmail, Outlook) ignora folhas de estilo e fontes externas.
export const emailTheme = {
	colors: {
		primary: "#15599a",
		primaryDark: "#0f4577",
		amber: "#fead41",
		amberInk: "#7a4a00",
		amberTint: "#fff6e8",
		ink: "#0a0a0a",
		body: "#3f3f46",
		muted: "#737373",
		subtle: "#f5f5f5",
		border: "#e5e5e5",
		surface: "#ffffff",
		destructive: "#d81f3f",
		destructiveTint: "#fdecef",
		success: "#15803d",
		successTint: "#ecfdf3",
	},
	fontFamily: "Raleway, 'Segoe UI', Helvetica, Arial, sans-serif",
	radius: "10px",
} as const;

const DEFAULT_APP_URL = "https://app.ampereenergias.com.br";

export function getAppUrl() {
	return (process.env.NEXT_PUBLIC_APP_URL || DEFAULT_APP_URL).replace(/\/+$/, "");
}

/** Imagens de e-mail precisam de URL absoluta e pública: servimos de `public/emails`. */
export function getEmailAssetUrl(fileName: string) {
	return `${process.env.EMAIL_ASSETS_BASE_URL?.replace(/\/+$/, "") || `${getAppUrl()}/emails`}/${fileName}`;
}
