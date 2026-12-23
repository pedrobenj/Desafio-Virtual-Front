"use client";

import { useState } from "react";

/**
 * Chave da lista que só muda quando os dados do novo filtro chegam.
 * Assim, filtrar troca a lista inteira sem animar; excluir anima só o item.
 */
export function useSettledKey(filter: object, isPlaceholder: boolean): string {
  const next = JSON.stringify(filter);
  const [key, setKey] = useState(next);
  if (!isPlaceholder && key !== next) {
    setKey(next);
    return next;
  }
  return key;
}
