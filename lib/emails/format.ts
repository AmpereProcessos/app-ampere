import dayjs from "dayjs";

const currencyFormatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const integerFormatter = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });

export function formatEmailCurrency(value: number | null | undefined) {
	return currencyFormatter.format(Number(value || 0));
}

export function formatEmailKilometers(value: number) {
	return `${integerFormatter.format(value)} km`;
}

/**
 * Datas do app são salvas como meia-noite UTC do dia escolhido; somar 3h evita que o dia
 * "volte" ao formatar no fuso de Brasília (mesma regra de `formatDateAsLocale`).
 */
export function formatEmailDate(date: string | Date | null | undefined) {
	if (!date) return null;
	const parsed = dayjs(date);
	if (!parsed.isValid()) return null;
	return parsed.add(3, "hour").format("DD/MM/YYYY");
}

export function joinPresent(values: Array<string | number | null | undefined>, separator: string) {
	return values.filter((value) => value !== null && value !== undefined && String(value).trim() !== "").join(separator);
}
