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

const ALL = "todos";

interface DesafioScopeProps {
  /** Acrescenta "Todos os desafios" à lista, para telas que sabem juntar. */
  allOption?: { isActive: boolean; onChange: (isActive: boolean) => void };
  children: (desafio: DesafioAdmin) => ReactNode;
}

/** Seletor de desafio no topo e o conteúdo do desafio escolhido abaixo. */
export function DesafioScope({ allOption, children }: DesafioScopeProps) {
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
              value={allOption?.isActive ? ALL : current.id}
              onChange={(id) => {
                allOption?.onChange(id === ALL);
                if (id !== ALL) select(id);
              }}
              className="md:max-w-md"
              options={[
                ...(allOption ? [{ value: ALL, label: "Todos os desafios" }] : []),
                ...desafios.map((item) => ({ value: item.id, label: item.nome, detail: DESAFIO_STATUS_LABEL[item.status] })),
              ]}
            />
            {children(current)}
          </>
        );
      }}
    </QueryState>
  );
}
