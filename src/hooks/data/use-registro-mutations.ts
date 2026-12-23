"use client";

import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createRegistroAction,
  deleteRegistroAction,
  restoreRegistroAction,
  updateRegistroAction,
  uploadFotoAction,
} from "@/app/actions/painel.actions";
import { useIdempotencyKey } from "@/hooks/use-idempotency-key";
import { formatKm } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import { undoToast } from "@/lib/utils/undo-toast";
import type { HttpResponse } from "@/types/http.interface";
import type { MarcoPercentual, RegistrarKmRequest, RegistroResultado } from "@/types/painel.interface";
import { useActionMutation } from "./use-action-mutation";

interface SaveInput {
  id: string | null;
  registro: Omit<RegistrarKmRequest, "fotoId">;
  foto: File | null;
}

interface RegistroMutationOptions {
  /** Devolve `true` quando a comemoração já ocupa o lugar do aviso. */
  onSaved: (marcos: MarcoPercentual[]) => boolean;
}

export function useRegistroMutations(codigo: string, { onSaved }: RegistroMutationOptions) {
  const client = useQueryClient();
  const idempotency = useIdempotencyKey();
  // A API devolve o painel recalculado: nada de somar km no navegador.
  const apply = (result: RegistroResultado) => client.setQueryData(queryKeys.painel(codigo), result.painel);

  const save = useActionMutation(
    async ({ id, registro, foto }: SaveInput): Promise<HttpResponse<RegistroResultado>> => {
      let fotoId: string | null = null;
      if (foto) {
        const form = new FormData();
        form.set("arquivo", foto);
        const upload = await uploadFotoAction(form);
        if (!upload.data) return { status: upload.status, code: upload.code, error: upload.error ?? "A foto não foi enviada." };
        fotoId = upload.data.id;
      }
      const body = { ...registro, fotoId };
      return id ? updateRegistroAction(id, body) : createRegistroAction(codigo, body, idempotency.current());
    },
    {
      silentError: true,
      onSuccess: (result, input) => {
        idempotency.renew();
        apply(result);
        if (onSaved(result.marcosNovos)) return;
        toast.success(input.id ? "Treino atualizado." : `Mais ${formatKm(input.registro.distanciaMetros)} na conta!`);
      },
      onError: (error) => {
        if ("status" in error && error.status !== 0) idempotency.renew();
      },
    },
  );

  const restore = useActionMutation(restoreRegistroAction, {
    onSuccess: (result) => {
      apply(result);
      toast.success("Treino de volta.");
    },
  });
  const remove = useActionMutation(deleteRegistroAction, {
    onSuccess: (result, id) => {
      apply(result);
      undoToast("Treino excluído.", () => restore.mutate(id));
    },
  });

  return { save, remove };
}
