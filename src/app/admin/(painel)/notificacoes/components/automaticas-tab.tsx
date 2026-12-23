"use client";

import { fetchAutomaticasAction } from "@/app/actions/admin-comunicacao.actions";
import { Card } from "@/components/ui/card";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { useAdminQuery } from "@/hooks/data/use-admin-query";
import { queryKeys } from "@/lib/utils/query-keys";
import { AutomaticaRow } from "./automatica-row";

export function AutomaticasTab() {
  const query = useAdminQuery(queryKeys.admin.automaticas, fetchAutomaticasAction);
  return (
    <QueryState query={query} skeleton={<SkeletonList count={5} itemClassName="h-14" />}>
      {(items) => (
        <Card>
          <p className="text-muted mb-2">Vão só para quem autorizou receber mensagens.</p>
          <ul className="divide-track divide-y">
            {items.map((item) => (
              <AutomaticaRow key={item.tipo} automatica={item} />
            ))}
          </ul>
        </Card>
      )}
    </QueryState>
  );
}
