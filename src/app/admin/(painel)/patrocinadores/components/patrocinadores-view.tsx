"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { fetchPatrocinadoresAction } from "@/app/actions/admin-patrocinadores.actions";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { NIVEL_PATROCINIO } from "@/enums/nivel-patrocinio.enum";
import { useAdminQuery } from "@/hooks/data/use-admin-query";
import { queryKeys } from "@/lib/utils/query-keys";
import type { PatrocinadorAdmin } from "@/types/patrocinador.interface";
import { PatrocinadorFormDialog } from "./patrocinador-form-dialog";
import { PatrocinadorGroup } from "./patrocinador-group";

export function PatrocinadoresView() {
  const query = useAdminQuery(queryKeys.admin.patrocinadores, fetchPatrocinadoresAction);
  const [form, setForm] = useState<{ patrocinador: PatrocinadorAdmin | null } | null>(null);
  return (
    <>
      <p className="text-muted">Aparecem no fim da página inicial, nesta ordem.</p>
      <Button className="md:self-start" onClick={() => setForm({ patrocinador: null })}>
        <Plus aria-hidden="true" /> Novo patrocinador
      </Button>
      <QueryState
        query={query}
        skeleton={<SkeletonList count={4} />}
        isEmpty={(items) => items.length === 0}
        empty={<EmptyState title="Nenhum patrocinador" description="Sem marcas cadastradas, a seção não aparece no site." />}
      >
        {(items) =>
          NIVEL_PATROCINIO.map((nivel) => (
            <PatrocinadorGroup
              key={nivel}
              nivel={nivel}
              patrocinadores={items.filter((item) => item.nivel === nivel)}
              onEdit={(patrocinador) => setForm({ patrocinador })}
            />
          ))
        }
      </QueryState>
      {form && <PatrocinadorFormDialog key={form.patrocinador?.id ?? "novo"} patrocinador={form.patrocinador} onClose={() => setForm(null)} />}
    </>
  );
}
