"use server";

import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "@/lib/env";
import { loginRequestSchema } from "@/lib/validations/contract/administracao.schema";
import { parseInput, respond } from "@/server/action";
import { createSessao, deleteSessao, startGoogle } from "@/server/api/endpoints/administracao";
import { ADMIN_LOGIN_PATH, clearAdminSession, saveAdminSession } from "@/server/api/session/admin-session";
import { cookieOptions, GOOGLE_STATE_COOKIE } from "@/server/api/session/cookies";
import type { LoginRequest } from "@/types/administracao.interface";

export async function loginAction(input: LoginRequest) {
  return respond(async () => {
    await saveAdminSession(await createSessao(parseInput(loginRequestSchema, input)));
    return null;
  });
}

export async function startGoogleAction() {
  return respond(async () => {
    const state = randomBytes(24).toString("hex");
    const { urlAutorizacao } = await startGoogle(`${env.NEXT_PUBLIC_SITE_URL}${ADMIN_LOGIN_PATH}/google`, state);
    const expires = new Date(Date.now() + 10 * 60_000).toISOString();
    (await cookies()).set(GOOGLE_STATE_COOKIE, state, cookieOptions(expires, ADMIN_LOGIN_PATH));
    return { url: urlAutorizacao };
  });
}

export async function logoutAction() {
  // Mesmo que a API falhe, a sessão sai deste aparelho.
  await respond(deleteSessao);
  await clearAdminSession();
  redirect(ADMIN_LOGIN_PATH);
}
