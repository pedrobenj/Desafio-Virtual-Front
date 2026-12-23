import "server-only";
import { env } from "@/lib/env";

export const ADMIN_ACCESS_COOKIE = "dv_admin_acesso";
export const ADMIN_REFRESH_COOKIE = "dv_admin_renovacao";
export const PARTICIPANT_COOKIE = "dv_participante";
export const GOOGLE_STATE_COOKIE = "dv_google_state";

export function cookieOptions(expiraEm: string, path = "/") {
  return {
    httpOnly: true,
    secure: env.NEXT_PUBLIC_SITE_URL.startsWith("https://"),
    sameSite: "lax" as const,
    path,
    expires: new Date(expiraEm),
  };
}
