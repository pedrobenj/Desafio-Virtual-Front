import "server-only";
import {
  inicioGoogleRequestSchema,
  loginGoogleRequestSchema,
  loginRequestSchema,
  renovarSessaoRequestSchema,
} from "@/lib/validations/contract/administracao.schema";
import { MockHttpError, route } from "../http";
import { createAdminSession, isRefreshToken, MOCK_ADMIN, MOCK_ADMIN_PASSWORD } from "../session";

export const administracaoRoutes = [
  route("POST /administracao/sessoes", { auth: "publico", body: loginRequestSchema }, ({ body }) => {
    if (body.email.toLowerCase() !== MOCK_ADMIN.email || body.senha !== MOCK_ADMIN_PASSWORD) {
      throw new MockHttpError(401, "CREDENCIAIS_INVALIDAS", "E-mail ou senha não conferem.");
    }
    return createAdminSession();
  }),
  route(
    "POST /administracao/sessoes/renovacao",
    { auth: "publico", body: renovarSessaoRequestSchema },
    ({ body }) => {
      if (!isRefreshToken(body.refreshToken)) {
        throw new MockHttpError(401, "SESSAO_EXPIRADA", "Entre de novo para continuar.");
      }
      return createAdminSession();
    },
  ),
  route(
    "POST /administracao/sessoes/google/inicio",
    { auth: "publico", body: inicioGoogleRequestSchema },
    ({ body }) => ({
      urlAutorizacao: `${body.redirectUri}?code=codigo-de-exemplo&state=${encodeURIComponent(body.state)}`,
    }),
  ),
  route(
    "POST /administracao/sessoes/google",
    { auth: "publico", body: loginGoogleRequestSchema },
    () => createAdminSession(),
  ),
  route("DELETE /administracao/sessoes/atual", { auth: "admin", status: 204 }, () => null),
  route("GET /administracao/eu", { auth: "admin" }, ({ admin }) => admin),
];
