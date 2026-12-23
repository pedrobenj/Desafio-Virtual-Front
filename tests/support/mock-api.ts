import { mockFetch } from "@/server/api/mocks/router";
import { createAdminSession, createParticipantSession } from "@/server/api/mocks/session";
import { DEMO_WHATSAPP } from "@/server/api/mocks/seed";
import { store } from "@/server/api/mocks/store";

interface CallOptions {
  body?: unknown;
  token?: string;
  key?: string;
}

/** Chama o mock pela mesma porta HTTP que o cliente usa. */
export async function call(definition: string, { body, token, key }: CallOptions = {}) {
  const [method, path] = definition.split(" ") as [string, string];
  const headers: Record<string, string> = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (key) headers["Idempotency-Key"] = key;
  const response = await mockFetch(new URL(`http://api.exemplo.test/api/v1${path}`), {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await response.text();
  return { status: response.status, json: text ? JSON.parse(text) : null };
}

export const adminToken = () => createAdminSession().accessToken;

export function demoPerson() {
  const person = store().participantes.find((item) => item.whatsapp === DEMO_WHATSAPP)!;
  const inscricao = store().inscricoes.find((item) => item.participanteId === person.id && item.desafioId === currentDesafio().id)!;
  return {
    person,
    inscricao,
    reader: createParticipantSession(person.id, "leitura").token,
    writer: createParticipantSession(person.id, "escrita").token,
  };
}

export const currentDesafio = () => store().desafios.find((item) => item.slug === "cidade-noturna")!;
