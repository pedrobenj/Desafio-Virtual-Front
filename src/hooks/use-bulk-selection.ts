"use client";

import { useState } from "react";
import { toggleItem } from "@/lib/utils/toggle-item";

export interface BulkItem<S extends string> {
  id: string;
  status: S;
  /** Dá para mudar em lote. */
  isEligible: boolean;
}

interface Selection<S extends string> {
  scope: string;
  status: S | null;
  ids: string[];
}

/**
 * Seleção de vários itens da mesma etapa. O primeiro marcado define a etapa.
 * `scope` é o filtro atual: se ele muda, a seleção recomeça, para nada ficar marcado fora da vista.
 */
export function useBulkSelection<S extends string>(items: BulkItem<S>[], scope: string) {
  const [isActive, setIsActive] = useState(false);
  const [stored, setStored] = useState<Selection<S>>({ scope, status: null, ids: [] });
  const eligible = items.filter((item) => item.isEligible);
  const chosen = stored.scope === scope ? stored : { scope, status: null, ids: [] };
  // Item que mudou de etapa ou saiu da lista deixa de estar marcado.
  const selected = eligible.filter((item) => item.status === chosen.status && chosen.ids.includes(item.id)).map((item) => item.id);
  const status = selected.length ? chosen.status : null;
  /** Etapa que "marcar todos" usa enquanto nada foi escolhido. */
  const targetStatus = status ?? eligible[0]?.status ?? null;
  const sameStage = eligible.filter((item) => item.status === targetStatus).map((item) => item.id).slice(0, 100);

  return {
    isActive: isActive && eligible.length > 0,
    canStart: eligible.length > 0,
    selected,
    status,
    targetStatus,
    sameStageCount: sameStage.length,
    isAllSelected: sameStage.length > 0 && selected.length === sameStage.length,
    isSelected: (id: string) => selected.includes(id),
    isDisabled: (item: BulkItem<S>) => !item.isEligible || (status !== null && item.status !== status),
    toggle: (item: BulkItem<S>) => setStored({ scope, status: item.status, ids: toggleItem(selected, item.id) }),
    toggleAll: () => setStored({ scope, status: targetStatus, ids: selected.length === sameStage.length ? [] : sameStage }),
    start: () => setIsActive(true),
    stop: () => {
      setIsActive(false);
      setStored({ scope, status: null, ids: [] });
    },
  };
}

export type BulkSelection<S extends string> = ReturnType<typeof useBulkSelection<S>>;
