import "server-only";
import { cookies } from "next/headers";
import type { z } from "zod";
import type { sessaoParticipanteSchema } from "@/lib/validations/contract/painel.schema";
import { apiRequest } from "../api-client";
import { ApiError } from "../api-error";
import { cookieOptions, PARTICIPANT_COOKIE } from "./cookies";

export async function saveParticipantSession(sessao: z.infer<typeof sessaoParticipanteSchema>) {
  (await cookies()).set(PARTICIPANT_COOKIE, sessao.token, cookieOptions(sessao.expiraEm));
}

export async function clearParticipantSession(): Promise<void> {
  (await cookies()).delete(PARTICIPANT_COOKIE);
}

export async function getParticipantToken(): Promise<string> {
  const token = (await cookies()).get(PARTICIPANT_COOKIE)?.value;
  if (!token) throw new ApiError(401, "SESSAO_EXPIRADA", "Consulte seu WhatsApp de novo.");
  return token;
}

type ParticipantRequest<S extends z.ZodType> = Omit<
  Parameters<typeof apiRequest<S>>[0],
  "token" | "shared"
>;

export async function participantRequest<S extends z.ZodType>(options: ParticipantRequest<S>) {
  return apiRequest<S>({ ...options, token: await getParticipantToken() });
}
