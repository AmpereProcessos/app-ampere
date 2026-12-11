import type { ReactNode } from "react";
import { Body, Button, Column, Container, Font, Head, Heading, Hr, Html, Img, Preview, Row, Section, Text } from "react-email";
import { emailTheme, getEmailAssetUrl } from "./theme";

const { colors, fontFamily, radius } = emailTheme;
const RALEWAY_WOFF2_URL = "https://fonts.gstatic.com/s/raleway/v37/1Ptug8zYS_SKggPNyC0ITw.woff2";

type EmailLayoutProps = {
	/** Texto exibido na prévia da caixa de entrada. */
	preview: string;
	/** Rótulo curto da área (ex.: CONTRATOS, ENGENHARIA). */
	eyebrow: string;
	title: string;
	children: ReactNode;
};

export function EmailLayout({ preview, eyebrow, title, children }: EmailLayoutProps) {
	return (
		<Html lang="pt-BR">
			<Head>
				{/* Raleway é variável: o mesmo arquivo atende os três pesos. Clientes sem suporte usam Helvetica/Arial. */}
				{[400, 600, 700].map((weight) => (
					<Font
						key={weight}
						fontFamily="Raleway"
						fallbackFontFamily={["Helvetica", "Arial", "sans-serif"]}
						webFont={{ url: RALEWAY_WOFF2_URL, format: "woff2" }}
						fontWeight={weight}
						fontStyle="normal"
					/>
				))}
			</Head>
			<Preview>{preview}</Preview>
			<Body style={{ backgroundColor: colors.subtle, margin: 0, padding: "32px 12px", fontFamily, fontVariantNumeric: "lining-nums" }}>
				<Container style={{ maxWidth: "600px", width: "100%", margin: "0 auto" }}>
					<Section
						style={{
							backgroundColor: colors.primary,
							borderRadius: `${radius} ${radius} 0 0`,
							padding: "24px 32px",
						}}
					>
						<Img src={getEmailAssetUrl("ampere-logo-branco.png")} width="132" height="52" alt="Ampère Energias" />
					</Section>
					<Section style={{ backgroundColor: colors.amber, height: "4px", lineHeight: "4px", fontSize: "4px" }}>&nbsp;</Section>
					<Section
						style={{
							backgroundColor: colors.surface,
							border: `1px solid ${colors.border}`,
							borderTop: "none",
							borderRadius: `0 0 ${radius} ${radius}`,
							padding: "32px 32px 16px",
						}}
					>
						<Text
							style={{
								margin: "0 0 8px",
								color: colors.primary,
								fontSize: "12px",
								fontWeight: 700,
								letterSpacing: "0.08em",
								textTransform: "uppercase",
							}}
						>
							{eyebrow}
						</Text>
						<Heading as="h1" style={{ margin: "0 0 16px", color: colors.ink, fontSize: "24px", lineHeight: "1.25", fontWeight: 700 }}>
							{title}
						</Heading>
						{children}
					</Section>
					<Text style={{ margin: "20px 0 0", color: colors.muted, fontSize: "12px", lineHeight: "1.6", textAlign: "center" }}>
						Notificação automática do App Ampère. Não é necessário responder este e-mail.
						<br />
						Ampère Energias
					</Text>
				</Container>
			</Body>
		</Html>
	);
}

export function Paragraph({ children }: { children: ReactNode }) {
	return <Text style={{ margin: "0 0 16px", color: colors.body, fontSize: "15px", lineHeight: "1.6" }}>{children}</Text>;
}

export function Strong({ children }: { children: ReactNode }) {
	return <strong style={{ color: colors.ink, fontWeight: 700 }}>{children}</strong>;
}

export type TDetailRow = { label: string; value: ReactNode };

export function DetailsTable({ title, rows }: { title?: string; rows: TDetailRow[] }) {
	const visibleRows = rows.filter((row) => row.value !== null && row.value !== undefined && row.value !== "");
	if (visibleRows.length === 0) return null;
	return (
		<Section style={{ margin: "8px 0 24px" }}>
			{title ? (
				<Text
					style={{
						margin: "0 0 4px",
						color: colors.muted,
						fontSize: "12px",
						fontWeight: 700,
						letterSpacing: "0.06em",
						textTransform: "uppercase",
					}}
				>
					{title}
				</Text>
			) : null}
			{visibleRows.map((row, index) => (
				<Row key={row.label} style={{ borderTop: index === 0 ? `1px solid ${colors.border}` : "none", borderBottom: `1px solid ${colors.border}` }}>
					<Column style={{ width: "42%", padding: "10px 12px 10px 0", verticalAlign: "top" }}>
						<Text style={{ margin: 0, color: colors.muted, fontSize: "13px", lineHeight: "1.4" }}>{row.label}</Text>
					</Column>
					<Column style={{ padding: "10px 0", verticalAlign: "top" }}>
						<Text style={{ margin: 0, color: colors.ink, fontSize: "14px", lineHeight: "1.4", fontWeight: 600, fontVariantNumeric: "lining-nums tabular-nums", overflowWrap: "anywhere", wordBreak: "break-word" }}>{row.value}</Text>
					</Column>
				</Row>
			))}
		</Section>
	);
}

type TCalloutTone = "attention" | "danger" | "success" | "info";
const calloutTones: Record<TCalloutTone, { accent: string; background: string; ink: string }> = {
	attention: { accent: colors.amber, background: colors.amberTint, ink: colors.amberInk },
	danger: { accent: colors.destructive, background: colors.destructiveTint, ink: colors.destructive },
	success: { accent: colors.success, background: colors.successTint, ink: colors.success },
	info: { accent: colors.primary, background: "#edf4fb", ink: colors.primary },
};

export function Callout({ tone, label, children }: { tone: TCalloutTone; label: string; children: ReactNode }) {
	const palette = calloutTones[tone];
	return (
		<Section
			style={{
				margin: "0 0 24px",
				backgroundColor: palette.background,
				borderLeft: `4px solid ${palette.accent}`,
				borderRadius: "6px",
				padding: "14px 16px",
			}}
		>
			<Text style={{ margin: "0 0 4px", color: palette.ink, fontSize: "12px", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
				{label}
			</Text>
			<Text style={{ margin: 0, color: colors.ink, fontSize: "15px", lineHeight: "1.5" }}>{children}</Text>
		</Section>
	);
}

export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
	return (
		<Section style={{ margin: "8px 0 8px" }}>
			<Button
				href={href}
				style={{
					backgroundColor: colors.primary,
					color: "#ffffff",
					borderRadius: "8px",
					padding: "12px 20px",
					fontSize: "14px",
					fontWeight: 700,
					textDecoration: "none",
					display: "inline-block",
				}}
			>
				{children}
			</Button>
			<Text style={{ margin: "12px 0 0", color: colors.muted, fontSize: "12px", lineHeight: "1.5", wordBreak: "break-all" }}>
				Se o botão não abrir, copie este endereço: {href}
			</Text>
		</Section>
	);
}

export function Divider() {
	return <Hr style={{ borderColor: colors.border, margin: "8px 0 24px" }} />;
}
