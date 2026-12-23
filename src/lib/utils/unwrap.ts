import type { HttpResponse } from "@/types/http.interface";

export class ActionError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "ActionError";
  }
}

/** Transforma `HttpResponse` em dado ou erro, inclusive quando a rede cai no caminho. */
export async function unwrap<T>(promise: Promise<HttpResponse<T>>): Promise<T> {
  let response: HttpResponse<T>;
  try {
    response = await promise;
  } catch {
    throw new ActionError(0, "SEM_CONEXAO", "Sem conexão. O que você digitou continua aqui.");
  }
  // Redirecionamento de sessão chega sem corpo.
  if (!response) throw new ActionError(401, "SESSAO_EXPIRADA", "Entre de novo para continuar.");
  if (response.error !== undefined) {
    throw new ActionError(response.status, response.code ?? "ERRO", response.error);
  }
  return response.data as T;
}
