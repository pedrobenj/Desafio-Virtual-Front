"use client";

import { useMutation, useQueryClient, type QueryKey } from "@tanstack/react-query";
import { toast } from "sonner";
import { unwrap } from "@/lib/utils/unwrap";
import type { HttpResponse } from "@/types/http.interface";

interface ActionMutationOptions<I, O> {
  /** Consultas a refazer depois do sucesso. */
  invalidate?: QueryKey;
  successMessage?: string | ((data: O, input: I) => string);
  onSuccess?: (data: O, input: I) => void;
  onError?: (error: Error) => void;
  /** O formulário mostra o erro junto do campo, sem toast. */
  silentError?: boolean;
}

export function useActionMutation<I, O>(
  action: (input: I) => Promise<HttpResponse<O>>,
  options: ActionMutationOptions<I, O> = {},
) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (input: I) => unwrap(action(input)),
    onSuccess: (data, input) => {
      if (options.invalidate) void client.invalidateQueries({ queryKey: options.invalidate });
      const message =
        typeof options.successMessage === "function"
          ? options.successMessage(data, input)
          : options.successMessage;
      if (message) toast.success(message);
      options.onSuccess?.(data, input);
    },
    onError: (error) => {
      if (!options.silentError) toast.error(error.message);
      options.onError?.(error);
    },
  });
}
