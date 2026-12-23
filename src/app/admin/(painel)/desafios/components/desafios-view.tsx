"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { useDesafiosAdmin } from "@/hooks/data/use-desafios-admin";
import type { DesafioAdmin } from "@/types/desafio.interface";
import { DesafioAdminCard } from "./desafio-admin-card";
import { DesafioFormDialog } from "./desafio-form-dialog";

export function DesafiosView() {
  const query = useDesafiosAdmin();
  const [form, setForm] = useState<{ desafio: DesafioAdmin | null } | null>(null);
  return (
    <>
      <Button className="md:self-start" onClick={() => setForm({ desafio: null })}>
        <Plus aria-hidden="true" /> Novo desafio
      </Button>
      <QueryState
        query={query}
        skeleton={<SkeletonList count={3} itemClassName="h-64" className="md:grid md:grid-cols-2" />}
        isEmpty={(desafios) => desafios.length === 0}
        empty={<EmptyState title="Nenhum desafio ainda" description="Toque em Novo desafio para criar o primeiro." />}
      >
        {(desafios) => (
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {desafios.map((desafio) => (
              <DesafioAdminCard key={desafio.id} desafio={desafio} onEdit={() => setForm({ desafio })} />
            ))}
          </ul>
        )}
      </QueryState>
      {form && <DesafioFormDialog key={form.desafio?.id ?? "novo"} open onOpenChange={(open) => !open && setForm(null)} desafio={form.desafio} />}
    </>
  );
}
