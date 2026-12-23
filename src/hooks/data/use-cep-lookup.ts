"use client";

import { useRef } from "react";
import { fetchCepAction } from "@/app/actions/publico.actions";
import { onlyDigits } from "@/lib/utils/parse";
import type { EnderecoCep } from "@/types/endereco.interface";
import { useActionMutation } from "./use-action-mutation";

/** Busca quando o CEP fica completo e ignora resposta atrasada de um CEP que já mudou. */
export function useCepLookup(onFound: (endereco: EnderecoCep) => void) {
  const latest = useRef("");
  const lookup = useActionMutation(fetchCepAction, {
    silentError: true,
    onSuccess: (endereco) => {
      if (endereco.cep === latest.current) onFound(endereco);
    },
  });
  const search = (text: string) => {
    const cep = onlyDigits(text);
    if (cep === latest.current) return;
    latest.current = cep;
    if (cep.length === 8) lookup.mutate(cep);
    else lookup.reset();
  };
  return { search, isPending: lookup.isPending, isNotFound: lookup.isError };
}
