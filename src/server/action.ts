import "server-only";
import { unstable_rethrow } from "next/navigation";
import type { z } from "zod";
import type { HttpResponse } from "@/types/http.interface";
import { ApiError } from "./api/api-error";
import { getAdminToken } from "./api/session/admin-session";

export function parseInput<S extends z.ZodType>(schema: S, input: unknown): z.infer<S> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    throw new ApiError(400, "VALIDACAO", parsed.error.issues[0]?.message ?? "Confira os dados.");
  }
  return parsed.data;
}

/** Toda server action devolve `HttpResponse`: erro esperado nunca vira exceção na tela. */
export async function respond<T>(run: () => Promise<T>): Promise<HttpResponse<T>> {
  try {
    return { status: 200, data: await run() };
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof ApiError) {
      return { status: error.status, code: error.codigo, error: error.message, title: "Não deu certo" };
    }
    console.error("Falha inesperada em server action", error instanceof Error ? error.name : "erro");
    return { status: 500, code: "ERRO_INTERNO", error: "Algo deu errado. Tente de novo.", title: "Não deu certo" };
  }
}

/** Confere a sessão antes de validar a entrada. */
export function respondAsAdmin<T>(run: () => Promise<T>): Promise<HttpResponse<T>> {
  return respond(async () => {
    await getAdminToken();
    return run();
  });
}
