import "server-only";
import { inicioGoogleSchema, sessaoAdminSchema } from "@/lib/validations/contract/administracao.schema";
import { semConteudoSchema } from "@/lib/validations/contract/common.schema";
import type { LoginRequest } from "@/types/administracao.interface";
import { apiRequest } from "../api-client";
import { adminRequest } from "../session/admin-session";

export const createSessao = (body: LoginRequest) =>
  apiRequest({ method: "POST", path: "/administracao/sessoes", body, schema: sessaoAdminSchema });

export const renewSessao = (refreshToken: string) =>
  apiRequest({ method: "POST", path: "/administracao/sessoes/renovacao", body: { refreshToken }, schema: sessaoAdminSchema });

export const startGoogle = (redirectUri: string, state: string) =>
  apiRequest({ method: "POST", path: "/administracao/sessoes/google/inicio", body: { redirectUri, state }, schema: inicioGoogleSchema });

export const finishGoogle = (codigo: string, redirectUri: string) =>
  apiRequest({ method: "POST", path: "/administracao/sessoes/google", body: { codigo, redirectUri }, schema: sessaoAdminSchema });

export const deleteSessao = () =>
  adminRequest({ method: "DELETE", path: "/administracao/sessoes/atual", schema: semConteudoSchema });
