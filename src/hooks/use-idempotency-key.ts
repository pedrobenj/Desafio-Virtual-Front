"use client";

import { useCallback, useRef } from "react";

/** A mesma tentativa repete a chave; só um envio concluído gera outra. */
export function useIdempotencyKey() {
  const key = useRef<string | null>(null);
  const current = useCallback(() => (key.current ??= crypto.randomUUID()), []);
  const renew = useCallback(() => {
    key.current = null;
  }, []);
  return { current, renew };
}
