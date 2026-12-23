import "server-only";
import type { NivelAcesso } from "@/enums/nivel-acesso.enum";
import { sessionInstant } from "./clock";

export const MOCK_ADMIN = {
  id: "adm_1",
  nome: "Organizador Exemplo",
  email: "admin@exemplo.com",
  papel: "dono" as const,
};
export const MOCK_ADMIN_PASSWORD = "desafio123";

/**
 * Tokens sem estado, só para o mock: o `proxy.ts` pode rodar em outro módulo e não enxergar a memória.
 * Não têm assinatura e não servem de modelo para a API real.
 */
function buildToken(...parts: string[]) {
  return ["mock", ...parts].join("~");
}

function readToken(token: string | null, kind: string): string[] | null {
  const parts = token?.split("~") ?? [];
  if (parts[0] !== "mock" || parts[1] !== kind) return null;
  const expires = Number(parts[parts.length - 1]);
  return expires > Date.now() ? parts.slice(2, -1) : null;
}

const epoch = (instant: string) => String(Date.parse(instant));

export function createAdminSession() {
  const accessExpiraEm = sessionInstant(15);
  const refreshExpiraEm = sessionInstant(60 * 24 * 7);
  return {
    accessToken: buildToken("acesso", epoch(accessExpiraEm)),
    accessExpiraEm,
    refreshToken: buildToken("renovacao", epoch(refreshExpiraEm)),
    refreshExpiraEm,
  };
}

export const isAdminToken = (token: string | null) => readToken(token, "acesso") !== null;
export const isRefreshToken = (token: string | null) => readToken(token, "renovacao") !== null;

export function createParticipantSession(participanteId: string, nivelAcesso: NivelAcesso) {
  const expiraEm = sessionInstant(nivelAcesso === "escrita" ? 60 * 12 : 60 * 24);
  return { token: buildToken("participante", participanteId, nivelAcesso, epoch(expiraEm)), expiraEm, nivelAcesso };
}

export function readParticipantToken(token: string | null) {
  const parts = readToken(token, "participante");
  if (!parts) return null;
  return { participanteId: parts[0]!, nivelAcesso: parts[1] as NivelAcesso };
}
