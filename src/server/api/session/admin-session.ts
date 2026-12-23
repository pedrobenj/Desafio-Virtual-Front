import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import type { z } from "zod";
import { administradorSchema } from "@/lib/validations/contract/administracao.schema";
import type { Administrador, SessaoAdmin } from "@/types/administracao.interface";
import { apiRequest } from "../api-client";
import { ApiError } from "../api-error";
import { ADMIN_ACCESS_COOKIE, ADMIN_REFRESH_COOKIE, cookieOptions } from "./cookies";

export const ADMIN_PATH = "/admin";
export const ADMIN_LOGIN_PATH = "/admin/login";

export async function saveAdminSession(sessao: SessaoAdmin): Promise<void> {
  const jar = await cookies();
  jar.set(ADMIN_ACCESS_COOKIE, sessao.accessToken, cookieOptions(sessao.accessExpiraEm, ADMIN_PATH));
  jar.set(ADMIN_REFRESH_COOKIE, sessao.refreshToken, cookieOptions(sessao.refreshExpiraEm, ADMIN_PATH));
}

export async function clearAdminSession(): Promise<void> {
  const jar = await cookies();
  jar.delete({ name: ADMIN_ACCESS_COOKIE, path: ADMIN_PATH });
  jar.delete({ name: ADMIN_REFRESH_COOKIE, path: ADMIN_PATH });
}

export async function getAdminToken(): Promise<string> {
  const token = (await cookies()).get(ADMIN_ACCESS_COOKIE)?.value;
  if (!token) throw new ApiError(401, "SESSAO_EXPIRADA", "Entre de novo para continuar.");
  return token;
}

type AdminRequest<S extends z.ZodType> = Omit<Parameters<typeof apiRequest<S>>[0], "token" | "shared">;

export async function adminRequest<S extends z.ZodType>(options: AdminRequest<S>) {
  return apiRequest<S>({ ...options, token: await getAdminToken() });
}

/** Toda página do admin chama esta função. Quem decide permissão continua sendo a API. */
export const requireAdminSession = cache(async (): Promise<Administrador> => {
  try {
    return await adminRequest({ path: "/administracao/eu", schema: administradorSchema });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) redirect(ADMIN_LOGIN_PATH);
    throw error;
  }
});
