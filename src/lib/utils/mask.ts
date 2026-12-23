import { onlyDigits } from "./parse";

export function maskPhone(text: string): string {
  let digits = onlyDigits(text);
  if (digits.length > 11 && digits.startsWith("55")) digits = digits.slice(2);
  digits = digits.slice(0, 11);
  if (digits.length < 3) return digits;
  const area = `(${digits.slice(0, 2)}) `;
  if (digits.length <= 7) return area + digits.slice(2);
  return `${area}${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function maskCep(text: string): string {
  const digits = onlyDigits(text).slice(0, 8);
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
}

/** Mantém só dígitos e uma vírgula, com até duas casas: serve para km e dinheiro. */
export function maskDecimal(text: string): string {
  const [integer = "", ...rest] = text.replace(/\./g, ",").replace(/[^\d,]/g, "").split(",");
  const head = integer.slice(0, 6);
  return rest.length ? `${head},${rest.join("").slice(0, 2)}` : head;
}
