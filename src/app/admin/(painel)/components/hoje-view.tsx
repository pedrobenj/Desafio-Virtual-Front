"use client";

import { EmptyState } from "@/components/ui/empty-state";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { PENDENCIA_TIPO_LABEL } from "@/enums/pendencia-tipo.enum";
import { usePendencias } from "@/hooks/data/use-pendencias";
import { PendenciaCard } from "./pendencia-card";

export function HojeView() {
  const query = usePendencias();
  return (
    <QueryState
      query={query}
      skeleton={<SkeletonList count={5} itemClassName="h-24" />}
      isEmpty={(items) => items.every((item) => item.quantidade === 0)}
      empty={<EmptyState title="Tudo em dia" description="Nenhum pagamento parado, envio pendente ou estoque acabando." />}
    >
      {(items) => {
        const clear = items.filter((item) => item.quantidade === 0);
        return (
          <>
            <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {items
                .filter((item) => item.quantidade > 0)
                .map((pendencia) => (
                  <PendenciaCard key={pendencia.tipo} pendencia={pendencia} />
                ))}
            </ul>
            {clear.length > 0 && (
              <p className="text-muted">
                <strong className="text-ink">Em dia:</strong> {clear.map((item) => PENDENCIA_TIPO_LABEL[item.tipo].toLowerCase()).join(", ")}.
              </p>
            )}
          </>
        );
      }}
    </QueryState>
  );
}
