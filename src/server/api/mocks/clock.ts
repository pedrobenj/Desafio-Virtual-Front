import "server-only";

/** "Hoje" do mock é fixo: os desafios de exemplo não envelhecem e os testes não mudam com o dia. */
export const MOCK_TODAY = "2026-12-22";
const BASE = Date.parse(`${MOCK_TODAY}T15:00:00.000Z`);
let tick = 0;

export function mockInstant(offsetMinutes = 0): string {
  tick += 1;
  return new Date(BASE + tick * 1000 + offsetMinutes * 60_000).toISOString();
}

/** Sessão usa o relógio real, porque vira validade de cookie no navegador. */
export function sessionInstant(minutes: number): string {
  return new Date(Date.now() + minutes * 60_000).toISOString();
}

export function addDays(day: string, days: number): string {
  return new Date(Date.parse(`${day}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
}

export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

export const minDay = (a: string, b: string) => (a < b ? a : b);
export const maxDay = (a: string, b: string) => (a > b ? a : b);
