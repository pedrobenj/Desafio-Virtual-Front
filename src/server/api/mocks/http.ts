import "server-only";
import type { z } from "zod";
import type { NivelAcesso } from "@/enums/nivel-acesso.enum";
import { MOCK_ADMIN } from "./session";

export class MockHttpError extends Error {
  constructor(
    readonly status: number,
    readonly codigo: string,
    mensagem: string,
  ) {
    super(mensagem);
  }
}

export const notFound = (what: string) =>
  new MockHttpError(404, "NAO_ENCONTRADO", `${what} não encontrado.`);
export const conflict = (message = "Outra pessoa mudou este item. Atualize e tente de novo.") =>
  new MockHttpError(409, "CONFLITO", message);
export const ruleError = (codigo: string, message: string) => new MockHttpError(422, codigo, message);

export type MockAuth = "publico" | NivelAcesso | "admin";

export interface MockContext<B = unknown> {
  params: Record<string, string>;
  query: Record<string, string>;
  body: B;
  participanteId: string;
  nivelAcesso: NivelAcesso;
  admin: typeof MOCK_ADMIN;
}

export interface MockRoute {
  method: string;
  path: string;
  auth: MockAuth;
  body?: z.ZodType;
  status: number;
  handler: (context: MockContext) => unknown;
}

interface RouteOptions<S extends z.ZodType> {
  auth: MockAuth;
  body?: S;
  status?: number;
}

export function route<S extends z.ZodType = z.ZodUnknown>(
  definition: `${"GET" | "POST" | "PUT" | "PATCH" | "DELETE"} /${string}`,
  options: RouteOptions<S>,
  handler: (context: MockContext<z.infer<S>>) => unknown,
): MockRoute {
  const [method, path] = definition.split(" ") as [string, string];
  return {
    method,
    path,
    auth: options.auth,
    body: options.body,
    status: options.status ?? 200,
    // O roteador valida o corpo com `options.body` antes de chamar.
    handler: handler as MockRoute["handler"],
  };
}

export function parseQuery<S extends z.ZodType>(schema: S, query: Record<string, string>): z.infer<S> {
  const parsed = schema.safeParse(query);
  if (!parsed.success) throw new MockHttpError(400, "VALIDACAO", "Filtro inválido.");
  return parsed.data;
}

/** Aplica a mesma mudança a cada item. O que a regra recusa não impede os outros. */
export function applyBatch(ids: string[], change: (id: string) => unknown) {
  const alterados: string[] = [];
  const recusados: string[] = [];
  for (const id of new Set(ids)) {
    try {
      change(id);
      alterados.push(id);
    } catch (error) {
      if (!(error instanceof MockHttpError)) throw error;
      recusados.push(id);
    }
  }
  return { alterados, recusados };
}

export function paginate<T>(items: T[], cursor: string | undefined, limit: number) {
  const start = Number(cursor ?? 0) || 0;
  const end = start + limit;
  return { items: items.slice(start, end), nextCursor: end < items.length ? String(end) : null };
}

export const all = <T>(items: T[]) => ({ items: items.slice(0, 100), nextCursor: null });
