import "server-only";
import { randomUUID } from "node:crypto";
import type { NivelAcesso } from "@/enums/nivel-acesso.enum";
import { administracaoRoutes } from "./handlers/administracao";
import { combosPublicoRoutes, simulacaoComboRoutes } from "./handlers/combos-publico";
import { comunicacaoRoutes } from "./handlers/comunicacao";
import { desafiosRoutes } from "./handlers/desafios";
import { exportacoesRoutes } from "./handlers/exportacoes";
import { inscricoesRoutes } from "./handlers/inscricoes";
import { painelRoutes } from "./handlers/painel";
import { participantesRoutes } from "./handlers/participantes";
import { patrocinadoresRoutes } from "./handlers/patrocinadores";
import { pendenciasRoutes } from "./handlers/pendencias";
import { publicoRoutes, simulacaoRoutes } from "./handlers/publico";
import { resultadosRoutes } from "./handlers/resultados";
import { vendasRoutes } from "./handlers/vendas";
import { MockHttpError, type MockRoute } from "./http";
import { isAdminToken, MOCK_ADMIN, readParticipantToken } from "./session";
import { store } from "./store";

export const contractRoutes: MockRoute[] = [
  ...publicoRoutes,
  ...combosPublicoRoutes,
  ...painelRoutes,
  ...administracaoRoutes,
  ...desafiosRoutes,
  ...inscricoesRoutes,
  ...participantesRoutes,
  ...resultadosRoutes,
  ...vendasRoutes,
  ...comunicacaoRoutes,
  ...exportacoesRoutes,
  ...patrocinadoresRoutes,
  ...pendenciasRoutes,
];
const routes = [...contractRoutes, ...simulacaoRoutes, ...simulacaoComboRoutes];

const LATENCY_MS = process.env.NODE_ENV === "test" ? 0 : 180;

function matchPath(pattern: string, path: string): Record<string, string> | null {
  const expected = pattern.split("/");
  const actual = path.split("/");
  if (expected.length !== actual.length) return null;
  const params: Record<string, string> = {};
  for (const [index, segment] of expected.entries()) {
    const value = actual[index]!;
    if (segment.startsWith(":")) params[segment.slice(1)] = decodeURIComponent(value);
    else if (segment !== value) return null;
  }
  return params;
}

function findRoute(method: string, path: string) {
  // Rota fixa ganha de rota com parâmetro ("automaticas" antes de ":id").
  const candidates = routes
    .filter((item) => item.method === method)
    .map((item) => ({ route: item, params: matchPath(item.path, path) }))
    .filter((item) => item.params !== null)
    .sort((a, b) => Object.keys(a.params!).length - Object.keys(b.params!).length);
  if (!candidates[0]) throw new MockHttpError(404, "ROTA_INEXISTENTE", "Rota não encontrada.");
  return candidates[0] as { route: MockRoute; params: Record<string, string> };
}

function authorize(route: MockRoute, token: string | null): { participanteId: string; nivelAcesso: NivelAcesso } {
  const anonymous = { participanteId: "", nivelAcesso: "leitura" as const };
  if (route.auth === "publico") return anonymous;
  if (route.auth === "admin") {
    if (!isAdminToken(token)) throw new MockHttpError(401, "SESSAO_EXPIRADA", "Entre de novo para continuar.");
    return anonymous;
  }
  const session = readParticipantToken(token);
  if (!session) throw new MockHttpError(401, "SESSAO_EXPIRADA", "Consulte seu WhatsApp de novo.");
  if (route.auth === "escrita" && session.nivelAcesso !== "escrita") {
    throw new MockHttpError(403, "CODIGO_NECESSARIO", "Confirme o código enviado por WhatsApp.");
  }
  return session;
}

function parseBody(route: MockRoute, body: BodyInit | null | undefined): unknown {
  if (body instanceof FormData) return body;
  if (!route.body) return undefined;
  const parsed = route.body.safeParse(typeof body === "string" ? JSON.parse(body) : undefined);
  if (!parsed.success) {
    throw new MockHttpError(400, "VALIDACAO", parsed.error.issues[0]?.message ?? "Dados inválidos.");
  }
  return parsed.data;
}

const errorResponse = (error: MockHttpError) =>
  Response.json(
    { error: { codigo: error.codigo, mensagem: error.message, requestId: randomUUID() } },
    { status: error.status },
  );

/** Mesma assinatura de `fetch`: o cliente não sabe se fala com o mock ou com o Nest. */
export async function mockFetch(url: URL, init: RequestInit): Promise<Response> {
  if (LATENCY_MS) await new Promise((resolve) => setTimeout(resolve, LATENCY_MS));
  const headers = new Headers(init.headers);
  try {
    const path = url.pathname.replace(/^\/api\/v1/, "");
    const { route, params } = findRoute(init.method ?? "GET", path);
    const session = authorize(route, headers.get("Authorization")?.replace("Bearer ", "") ?? null);
    const body = parseBody(route, init.body);

    const key = headers.get("Idempotency-Key");
    const memory = store().idempotencia;
    const previous = key ? memory[`${path}|${key}`] : undefined;
    if (previous) return Response.json(previous.body, { status: previous.status });

    const result = route.handler({
      params,
      query: Object.fromEntries(url.searchParams),
      body,
      admin: MOCK_ADMIN,
      ...session,
    });
    if (result instanceof Response) return result;
    if (key) memory[`${path}|${key}`] = { status: route.status, body: result };
    return route.status === 204
      ? new Response(null, { status: 204 })
      : Response.json(result, { status: route.status });
  } catch (error) {
    if (error instanceof MockHttpError) return errorResponse(error);
    throw error;
  }
}
