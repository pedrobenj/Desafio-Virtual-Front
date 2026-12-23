import { NextResponse, type NextRequest } from "next/server";
import { ApiError } from "@/server/api/api-error";
import { renewSessao } from "@/server/api/endpoints/administracao";
import { ADMIN_LOGIN_PATH, ADMIN_PATH } from "@/server/api/session/admin-session";
import { ADMIN_ACCESS_COOKIE, ADMIN_REFRESH_COOKIE, cookieOptions } from "@/server/api/session/cookies";
import type { SessaoAdmin } from "@/types/administracao.interface";

/** O refresh token roda a cada uso: pedidos simultâneos precisam dividir a mesma renovação. */
const renewals = new Map<string, Promise<SessaoAdmin>>();

function renewOnce(refreshToken: string): Promise<SessaoAdmin> {
  let renewal = renewals.get(refreshToken);
  if (!renewal) {
    renewal = renewSessao(refreshToken);
    renewals.set(refreshToken, renewal);
    const forget = () => setTimeout(() => renewals.delete(refreshToken), 10_000);
    renewal.then(forget, forget);
  }
  return renewal;
}

function toLogin(request: NextRequest) {
  const response = NextResponse.redirect(new URL(ADMIN_LOGIN_PATH, request.url));
  response.cookies.delete({ name: ADMIN_REFRESH_COOKIE, path: ADMIN_PATH });
  return response;
}

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith(ADMIN_LOGIN_PATH)) return NextResponse.next();
  if (request.cookies.has(ADMIN_ACCESS_COOKIE)) return NextResponse.next();

  const refreshToken = request.cookies.get(ADMIN_REFRESH_COOKIE)?.value;
  if (!refreshToken) return toLogin(request);
  try {
    const sessao = await renewOnce(refreshToken);
    // O pedido atual também precisa enxergar os cookies novos.
    request.cookies.set(ADMIN_ACCESS_COOKIE, sessao.accessToken);
    request.cookies.set(ADMIN_REFRESH_COOKIE, sessao.refreshToken);
    const response = NextResponse.next({ request: { headers: request.headers } });
    response.cookies.set(ADMIN_ACCESS_COOKIE, sessao.accessToken, cookieOptions(sessao.accessExpiraEm, ADMIN_PATH));
    response.cookies.set(ADMIN_REFRESH_COOKIE, sessao.refreshToken, cookieOptions(sessao.refreshExpiraEm, ADMIN_PATH));
    return response;
  } catch (error) {
    // API fora do ar não derruba a sessão: a página mostra o erro com "tentar de novo".
    if (error instanceof ApiError && error.status === 401) return toLogin(request);
    return NextResponse.next();
  }
}

export const config = { matcher: ["/admin/:path*"] };
