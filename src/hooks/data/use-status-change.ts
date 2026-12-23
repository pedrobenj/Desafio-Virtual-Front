"use client";

import { queryKeys } from "@/lib/utils/query-keys";
import { undoToast } from "@/lib/utils/undo-toast";
import type { HttpResponse } from "@/types/http.interface";
import { useActionMutation } from "./use-action-mutation";

interface StatusChange<S extends string> {
  id: string;
  from: S;
  to: S;
}

/** Envia o status esperado: se outra pessoa mudou antes, a API recusa em vez de sobrescrever. */
export function useStatusChange<S extends string>(
  action: (id: string, input: { status: S; statusEsperado: S }) => Promise<HttpResponse<unknown>>,
  message: (to: S) => string,
) {
  const send = ({ id, from, to }: StatusChange<S>) => action(id, { status: to, statusEsperado: from });
  const undo = useActionMutation(send, { invalidate: queryKeys.admin.all, successMessage: "Mudança desfeita." });
  return useActionMutation(send, {
    invalidate: queryKeys.admin.all,
    onSuccess: (_data, { id, from, to }) => undoToast(message(to), () => undo.mutate({ id, from: to, to: from })),
  });
}
