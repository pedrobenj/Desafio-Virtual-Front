"use client";

import Link from "next/link";
import { BackLink } from "@/components/layout/back-link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { useDesafiosAdmin } from "@/hooks/data/use-desafios-admin";
import { ConfigurarForm } from "./configurar-form";

interface ConfigurarViewProps {
  id: string;
}

export function ConfigurarView({ id }: ConfigurarViewProps) {
  const query = useDesafiosAdmin();
  return (
    <>
      <BackLink href="/admin/desafios">Desafios</BackLink>
      <QueryState query={query} skeleton={<SkeletonList count={3} itemClassName="h-48" />}>
        {(desafios) => {
          const desafio = desafios.find((item) => item.id === id);
          if (desafio) return <ConfigurarForm key={desafio.id} desafio={desafio} />;
          return (
            <EmptyState
              title="Desafio não encontrado"
              description="Ele pode ter sido excluído."
              action={
                <Button asChild size="md">
                  <Link href="/admin/desafios">Ver desafios</Link>
                </Button>
              }
            />
          );
        }}
      </QueryState>
    </>
  );
}
