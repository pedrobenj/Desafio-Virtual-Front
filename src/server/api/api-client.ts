import "server-only";
import { headers } from "next/headers";
import type { z } from "zod";
import { env } from "@/lib/env";
import { erroSchema } from "@/lib/validations/contract/common.schema";
import { ApiError } from "./api-error";

const TIMEOUT_MS = 10_000;

export type QueryValue = string | number | boolean | null | undefined;

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  query?: Record<string, QueryValue>;
  body?: unknown;
  token?: string | null;
  idempotencyKey?: string;
  /** Dado público dentro de `use cache`, onde não existe requisição para ler IP e domínio. */
  shared?: boolean;
}

function buildUrl({ path, query }: RequestOptions): URL {
  const url = new URL(`${env.API_URL.replace(/\/$/, "")}${path}`);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, String(value));
  }
  return url;
}

async function buildHeaders(options: RequestOptions): Promise<Headers> {
  const result = new Headers({ "X-BFF-Secret": env.BFF_SECRET });
  if (options.shared) {
    result.set("X-Forwarded-Host", new URL(env.NEXT_PUBLIC_SITE_URL).host);
  } else {
    const incoming = await headers();
    const ip = incoming.get("x-forwarded-for");
    const host = incoming.get("x-forwarded-host") ?? incoming.get("host");
    if (ip) result.set("X-Forwarded-For", ip);
    if (host) result.set("X-Forwarded-Host", host);
  }
  if (options.token) result.set("Authorization", `Bearer ${options.token}`);
  if (options.idempotencyKey) result.set("Idempotency-Key", options.idempotencyKey);
  return result;
}

/** Único ponto em que o mock e a API real se separam. Daqui para cima, tudo é igual. */
async function send(url: URL, init: RequestInit): Promise<Response> {
  if (env.USE_MOCK_API) {
    const { mockFetch } = await import("./mocks/router");
    return mockFetch(url, init);
  }
  try {
    return await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch {
    throw new ApiError(503, "API_INDISPONIVEL", "Não conseguimos falar com o servidor.");
  }
}

async function toApiError(response: Response): Promise<ApiError> {
  const parsed = erroSchema.safeParse(await response.json().catch(() => null));
  if (!parsed.success) {
    return new ApiError(response.status, "ERRO_DESCONHECIDO", "Algo deu errado. Tente de novo.");
  }
  const { codigo, mensagem, requestId } = parsed.data.error;
  return new ApiError(response.status, codigo, mensagem, requestId);
}

async function execute(options: RequestOptions): Promise<Response> {
  const requestHeaders = await buildHeaders(options);
  let body: BodyInit | undefined;
  if (options.body instanceof FormData) {
    body = options.body;
  } else if (options.body !== undefined) {
    requestHeaders.set("Content-Type", "application/json");
    body = JSON.stringify(options.body);
  }
  const response = await send(buildUrl(options), {
    method: options.method ?? "GET",
    headers: requestHeaders,
    body,
  });
  if (!response.ok) throw await toApiError(response);
  return response;
}

export async function apiRequest<S extends z.ZodType>(
  options: RequestOptions & { schema: S },
): Promise<z.infer<S>> {
  const response = await execute(options);
  const json: unknown = response.status === 204 ? null : await response.json().catch(() => undefined);
  const parsed = options.schema.safeParse(json);
  if (!parsed.success) {
    // Caminho dos campos, nunca os valores: a resposta pode ter dado pessoal.
    const fields = parsed.error.issues.map((issue) => issue.path.join(".")).join(", ");
    console.error(`Resposta fora do contrato: ${options.method ?? "GET"} [${fields}]`);
    throw new ApiError(502, "RESPOSTA_FORA_DO_CONTRATO", "O servidor respondeu algo inesperado.");
  }
  return parsed.data;
}

export async function apiDownload(options: RequestOptions): Promise<Response> {
  return execute(options);
}
