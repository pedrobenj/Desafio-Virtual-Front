"use client";

import { toast } from "sonner";
import { queryKeys } from "@/lib/utils/query-keys";
import { undoToast } from "@/lib/utils/undo-toast";
import type { HttpResponse } from "@/types/http.interface";
import type { Lote, MudarStatusLote } from "@/types/lote.interface";
import { useActionMutation } from "./use-action-mutation";

interface BulkStatusOptions<S extends string> {
  message: (count: number, status: S) => string;
  /** Só para mudança que a API aceita desfazer. */
  canUndo?: boolean;
  onDone: () => void;
}

export function useBulkStatus<S extends string>(
  action: (input: MudarStatusLote<S>) => Promise<HttpResponse<Lote>>,
  { message, canUndo, onDone }: BulkStatusOptions<S>,
) {
  const warnSkipped = ({ recusados }: Lote) => {
    if (!recusados.length) return;
    toast.warning(recusados.length === 1 ? "1 não pôde mudar e ficou como estava." : `${recusados.length} não puderam mudar e ficaram como estavam.`);
  };
  const undo = useActionMutation(action, {
    invalidate: queryKeys.admin.all,
    onSuccess: (lote) => {
      if (lote.alterados.length) toast.success("Mudança desfeita.");
      warnSkipped(lote);
    },
  });
  return useActionMutation(action, {
    invalidate: queryKeys.admin.all,
    onSuccess: (lote, { status, statusEsperado }) => {
      const { alterados } = lote;
      if (alterados.length) {
        const text = message(alterados.length, status);
        if (canUndo) undoToast(text, () => undo.mutate({ ids: alterados, status: statusEsperado, statusEsperado: status }));
        else toast.success(text);
      }
      warnSkipped(lote);
      onDone();
    },
  });
}
