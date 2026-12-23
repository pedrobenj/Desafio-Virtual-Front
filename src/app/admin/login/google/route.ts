import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { env } from "@/lib/env";
import { respond } from "@/server/action";
import { finishGoogle } from "@/server/api/endpoints/administracao";
import { ADMIN_LOGIN_PATH, ADMIN_PATH, saveAdminSession } from "@/server/api/session/admin-session";
import { GOOGLE_STATE_COOKIE } from "@/server/api/session/cookies";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const expected = request.cookies.get(GOOGLE_STATE_COOKIE)?.value;
  if (!code || !state || state !== expected) redirect(ADMIN_LOGIN_PATH);
  const result = await respond(async () =>
    saveAdminSession(await finishGoogle(code, `${env.NEXT_PUBLIC_SITE_URL}${ADMIN_LOGIN_PATH}/google`)),
  );
  redirect(result.status === 200 ? ADMIN_PATH : ADMIN_LOGIN_PATH);
}
