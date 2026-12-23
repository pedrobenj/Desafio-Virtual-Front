"use client";

import { AnimatePresence } from "motion/react";
import { useState } from "react";
import { fetchConferenciasAction } from "@/app/actions/admin-cadastros.actions";
import { ParticipanteDialog } from "@/components/admin/participante-dialog";
import { ProgressBar } from "@/components/motion/progress-bar";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { useAdminQuery } from "@/hooks/data/use-admin-query";
import { pluralize } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import { ConferenciaCard } from "./conferencia-card";

export function ConferenciaView() {
  const query = useAdminQuery(queryKeys.admin.conferencias, fetchConferenciasAction);
  const [editingId, setEditingId] = useState<string | null>(null);
  return (
    <>
      <QueryState query={query} skeleton={<SkeletonList count={4} itemClassName="h-48" />}>
        {({ items, resumo }) => {
          const total = resumo.pendentes + resumo.conferidas;
          return (
            <>
              <Card className="flex flex-col gap-2">
                <strong className="display text-[28px]">
                  {resumo.pendentes ? `Para conferir: ${resumo.pendentes}` : "Nada pendente"}
                </strong>
                <p className="text-muted">
                  {resumo.conferidas} de {pluralize(total, "conferido", "conferidos")}. Revise antes de enviar as medalhas.
                </p>
                <ProgressBar value={total ? (resumo.conferidas / total) * 100 : 100} label="Cadastros conferidos" barClassName="bg-success" />
              </Card>
              {items.length ? (
                <ul className="grid gap-3 md:grid-cols-2">
                  <AnimatePresence initial={false}>
                    {items.map((conferencia) => (
                      <ConferenciaCard key={conferencia.id} conferencia={conferencia} onEdit={() => setEditingId(conferencia.participante.id)} />
                    ))}
                  </AnimatePresence>
                </ul>
              ) : (
                <EmptyState title="Tudo conferido" description="As medalhas podem sair com os endereços certos." />
              )}
            </>
          );
        }}
      </QueryState>
      {editingId && <ParticipanteDialog key={editingId} id={editingId} startEditing onClose={() => setEditingId(null)} />}
    </>
  );
}
