import "server-only";
import { notFound, redirect } from "next/navigation";
import { ApiError } from "../api-error";

/** Sem sessão, volta para a consulta; inscrição de outra pessoa é 404. */
export async function loadForParticipant<T>(load: () => Promise<T>): Promise<T> {
  try {
    return await load();
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) redirect("/consulta");
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}
