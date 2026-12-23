"use client";

import { fetchNotificacoesAction } from "@/app/actions/admin-comunicacao.actions";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { useAdminQuery } from "@/hooks/data/use-admin-query";
import { queryKeys } from "@/lib/utils/query-keys";
import { EnviadaItem } from "./enviada-item";

export function EnviadasTab() {
  const query = useAdminQuery(queryKeys.admin.notificacoes, fetchNotificacoesAction);
  return (
    <QueryState
      query={query}
      skeleton={<SkeletonList count={3} itemClassName="h-28" />}
      isEmpty={(items) => items.length === 0}
      empty={<EmptyState title="Nada enviado" description="As mensagens enviadas aparecem aqui." />}
    >
      {(items) => (
        <ul className="grid gap-3 md:grid-cols-2">
          {items.map((item) => (
            <EnviadaItem key={item.id} notificacao={item} />
          ))}
        </ul>
      )}
    </QueryState>
  );
}
