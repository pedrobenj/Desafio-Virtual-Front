"use client";

import { UnpaidFilter } from "@/components/admin/unpaid-filter";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { Select } from "@/components/ui/select";
import { useDesafiosAdmin } from "@/hooks/data/use-desafios-admin";
import { formatKm, pluralize } from "@/lib/utils/format";
import { useInscricaoFilterStore } from "@/stores/inscricao-filter.store";

interface InscricaoFilterDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  total?: number;
}

export function InscricaoFilterDialog({ open, onOpenChange, total }: InscricaoFilterDialogProps) {
  const { filter, patch, clear } = useInscricaoFilterStore();
  const desafios = useDesafiosAdmin();
  const metas = [...new Set((desafios.data ?? []).flatMap((item) => item.metasMetros))].sort((a, b) => a - b);
  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange} title="Filtros">
      <Field label="Desafio">
        {(control) => (
          <Select
            {...control}
            placeholder="Todos"
            value={filter.desafioId ?? ""}
            options={(desafios.data ?? []).map((item) => ({ value: item.id, label: item.nome }))}
            onChange={(event) => patch({ desafioId: event.target.value || undefined })}
          />
        )}
      </Field>
      <Field label="Meta">
        {(control) => (
          <Select
            {...control}
            placeholder="Todas"
            value={filter.metaMetros ?? ""}
            options={metas.map((value) => ({ value: String(value), label: formatKm(value) }))}
            onChange={(event) => patch({ metaMetros: Number(event.target.value) || undefined })}
          />
        )}
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Inscrição de">
          {(control) => (
            <Input {...control} type="date" max={filter.ate} value={filter.de ?? ""} onChange={(event) => patch({ de: event.target.value || undefined })} />
          )}
        </Field>
        <Field label="Inscrição até">
          {(control) => (
            <Input {...control} type="date" min={filter.de} value={filter.ate ?? ""} onChange={(event) => patch({ ate: event.target.value || undefined })} />
          )}
        </Field>
      </div>
      <UnpaidFilter
        value={filter.semPagarDias}
        onChange={(semPagarDias) => patch({ semPagarDias, status: semPagarDias ? "aguardando_pagamento" : filter.status })}
      />
      <Button block onClick={() => onOpenChange(false)}>
        {total === undefined ? "Ver inscrições" : `Ver ${pluralize(total, "inscrição", "inscrições")}`}
      </Button>
      <Button block variant="outline" size="md" onClick={clear}>
        Limpar filtros
      </Button>
    </ResponsiveDialog>
  );
}
