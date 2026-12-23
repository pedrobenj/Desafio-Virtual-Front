/** Aceita "12,5" e "12.5". Devolve metros inteiros, ou null se não for um número positivo. */
export function parseKmToMeters(text: string): number | null {
  const normalized = text.trim().replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(normalized)) return null;
  const meters = Math.round(Number(normalized) * 1000);
  return meters > 0 ? meters : null;
}

/** Aceita "49,90", "1.234,56" e "R$ 49". Devolve centavos inteiros. */
export function parseMoneyToCents(text: string): number | null {
  const normalized = text.replace(/[R$\s]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;
  const cents = Math.round(Number(normalized) * 100);
  return cents > 0 ? cents : null;
}

export function onlyDigits(text: string): string {
  return text.replace(/\D/g, "");
}

/** "(85) 95550-0142" para "+5585955500142". */
export function phoneToE164(text: string): string {
  const digits = onlyDigits(text);
  return `+55${digits.length > 11 && digits.startsWith("55") ? digits.slice(2) : digits}`;
}

export function emptyToNull(text: string): string | null {
  const trimmed = text.trim();
  return trimmed === "" ? null : trimmed;
}
