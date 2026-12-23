"use client";

import { Button } from "@/components/ui/button";
import type { BulkSelection } from "@/hooks/use-bulk-selection";
import { pluralize } from "@/lib/utils/format";

interface BulkBarProps<S extends string> {
  selection: BulkSelection<S>;
  labels: Record<S, string>;
  /** Para onde os marcados podem ir a partir da etapa em que estão. */
  actions: { status: S; label: string }[];
  isSaving: boolean;
  onAction: (status: S) => void;
}

/** Fica no lugar da barra de navegação enquanto a pessoa escolhe os itens. */
export function BulkBar<S extends string>({ selection, labels, actions, isSaving, onAction }: BulkBarProps<S>) {
  const { selected, targetStatus, sameStageCount, isAllSelected, toggleAll, stop } = selection;
  return (
    <>
      <div className="h-24 lg:h-32" aria-hidden="true" />
      <section
        aria-label="Marcar vários"
        className="bg-surface fixed inset-x-0 bottom-0 z-40 flex flex-col gap-2.5 border-t border-[#ddd9ef] px-4 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] lg:left-[260px] lg:px-8"
      >
        <div className="flex items-center justify-between gap-3">
          <p aria-live="polite" className="font-bold">
            {selected.length ? pluralize(selected.length, "marcado", "marcados") : "Toque para marcar"}
          </p>
          <Button variant="soft" size="sm" disabled={isSaving} onClick={stop}>
            Cancelar
          </Button>
        </div>
        <div className="flex flex-col gap-2.5 md:flex-row">
          {targetStatus && (
            <Button variant="outline" size="md" className="md:flex-1" disabled={isSaving} onClick={toggleAll}>
              {isAllSelected ? "Desmarcar todos" : `Marcar todos: ${labels[targetStatus]} (${sameStageCount})`}
            </Button>
          )}
          {selected.length > 0 && (
            <div className="flex gap-2.5 md:flex-1">
              {actions.map((action) => (
                <Button key={action.status} size="md" className="flex-1" isLoading={isSaving} onClick={() => onAction(action.status)}>
                  {action.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
