"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { OptionPicker } from "@/components/ui/option-picker";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { DESAFIO_STATUS_LABEL } from "@/enums/desafio-status.enum";
import { useDesafiosAdmin } from "@/hooks/data/use-desafios-admin";
import { useAdminChallengeStore } from "@/stores/admin-challenge.store";
import type { DesafioAdmin } from "@/types/desafio.interface";

interface DesafioScopeProps {
  children: (desafio: DesafioAdmin) => ReactNode;
}

/** Seletor de desafio no topo e o conteúdo do desafio escolhido abaixo. */
export function DesafioScope({ children }: DesafioScopeProps) {
  const query = useDesafiosAdmin();
  const { desafioId, select } = useAdminChallengeStore();
  return (
    <QueryState
      query={query}
      skeleton={<SkeletonList count={4} />}
      isEmpty={(desafios) => desafios.length === 0}
      empty={
        <EmptyState
          title="Nenhum desafio ainda"
          description="Crie o primeiro desafio para acompanhar inscrições e km."
          action={
            <Button asChild>
              <Link href="/admin/desafios">Criar desafio</Link>
            </Button>
          }
        />
      }
    >
      {(desafios) => {
        const current =
          desafios.find((item) => item.id === desafioId) ??
          desafios.find((item) => item.status === "em_andamento") ??
          desafios[0]!;
        return (
          <>
            <OptionPicker
              title="Desafio"
              value={current.id}
              onChange={select}
              className="md:max-w-md"
              options={desafios.map((item) => ({ value: item.id, label: item.nome, detail: DESAFIO_STATUS_LABEL[item.status] }))}
            />
            {children(current)}
          </>
        );
      }}
    </QueryState>
  );
}
