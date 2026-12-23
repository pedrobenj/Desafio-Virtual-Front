import type { HttpResponse } from "@/types/http.interface";

/** Segura o resultado até completar `ms`. Erro aparece na hora: não há o que esperar. */
export async function withSuspense<T>(request: Promise<HttpResponse<T>>, ms: number): Promise<HttpResponse<T>> {
  const minimum = new Promise<void>((resolve) => setTimeout(resolve, ms));
  const response = await request;
  if (!response.error) await minimum;
  return response;
}
