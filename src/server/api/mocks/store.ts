import "server-only";
import { randomBytes } from "node:crypto";
import type { MockStore } from "./entities.interface";
import { createSeed } from "./seed";

const globalStore = globalThis as typeof globalThis & { __desafioMockStore?: MockStore };

/** Em memória e no processo: reiniciar o servidor volta ao estado inicial. */
export function store(): MockStore {
  return (globalStore.__desafioMockStore ??= createSeed());
}

export function resetStore(): void {
  globalStore.__desafioMockStore = undefined;
}

export function nextId(prefix: string): string {
  const db = store();
  db.sequencia += 1;
  return `${prefix}_${db.sequencia}`;
}

const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

/** Código aleatório: aparece em URL pública e não pode ser adivinhado por sequência. */
export function publicCode(prefix: string): string {
  return `${prefix}-${Array.from(randomBytes(8), (byte) => ALPHABET[byte % 32]).join("")}`;
}
