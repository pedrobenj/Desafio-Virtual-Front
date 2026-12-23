"use client";

import { useQuery, type QueryKey } from "@tanstack/react-query";
import { unwrap } from "@/lib/utils/unwrap";
import type { HttpResponse } from "@/types/http.interface";

/** Leitura simples do admin: uma server action, uma chave. */
export function useAdminQuery<T>(queryKey: QueryKey, action: () => Promise<HttpResponse<T>>) {
  return useQuery({ queryKey, queryFn: () => unwrap(action()) });
}
