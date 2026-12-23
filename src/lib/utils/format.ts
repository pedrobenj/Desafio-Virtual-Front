const numberFormats = new Map<number, Intl.NumberFormat>();

export function formatNumber(value: number, digits = 0): string {
  let format = numberFormats.get(digits);
  if (!format) {
    format = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: digits });
    numberFormats.set(digits, format);
  }
  return format.format(value);
}

/** Metros para "12,5" (sem unidade). */
export function formatKmValue(meters: number, digits = 2): string {
  return formatNumber(meters / 1000, digits);
}

/** Metros para "12,5 km". */
export function formatKm(meters: number, digits = 2): string {
  return `${formatKmValue(meters, digits)} km`;
}

const moneyFormat = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatMoney(cents: number): string {
  return moneyFormat.format(cents / 100);
}

export function formatPercent(value: number, digits = 0): string {
  return `${formatNumber(value, digits)}%`;
}

const MONTHS = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

/** "2026-12-22" para "22/12/2026", sem passar por Date (evita erro de fuso). */
export function formatDay(day: string): string {
  return day.split("-").reverse().join("/");
}

export function formatDayShort(day: string): string {
  return formatDay(day).slice(0, 5);
}

export function formatDayLong(day: string): string {
  const [, month, date] = day.split("-");
  return `${Number(date)} de ${MONTHS[Number(month) - 1]}`;
}

/** "1 a 31 de dezembro" ou "28 de novembro a 5 de dezembro". */
export function formatPeriod(start: string, end: string): string {
  if (start.slice(0, 7) === end.slice(0, 7)) {
    return `${Number(start.slice(8))} a ${formatDayLong(end)}`;
  }
  return `${formatDayLong(start)} a ${formatDayLong(end)}`;
}

export function formatMonth(month: string): string {
  return MONTHS[Number(month.slice(5, 7)) - 1] ?? month;
}

const instantFormat = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Fortaleza",
  day: "2-digit",
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

export function formatInstant(instant: string): string {
  return instantFormat.format(new Date(instant)).replace(",", " às");
}

/** "+5585955500142" para "(85) 95550-0142". Valor já mascarado passa direto. */
export function formatPhone(phone: string): string {
  const match = /^\+55(\d{2})(\d{5})(\d{4})$/.exec(phone);
  return match ? `(${match[1]}) ${match[2]}-${match[3]}` : phone;
}

export function formatCep(cep: string): string {
  return cep.replace(/^(\d{5})(\d{3})$/, "$1-$2");
}

export function pluralize(count: number, singular: string, plural: string): string {
  return `${formatNumber(count)} ${count === 1 ? singular : plural}`;
}

/** Para o meio da frase, sem estragar nome próprio: "Envio pelos Correios" vira "envio pelos Correios". */
export function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name;
}

export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
