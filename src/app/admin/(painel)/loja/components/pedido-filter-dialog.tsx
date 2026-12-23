"use client";

import { FilterSelect } from "@/components/admin/filter-select";
import { PlaceFilter } from "@/components/admin/place-filter";
import { UnpaidFilter } from "@/components/admin/unpaid-filter";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { pluralize } from "@/lib/utils/format";
import { usePedidoFilterStore } from "@/stores/pedido-filter.store";
import type { PedidosAdmin } from "@/types/loja.interface";

interface PedidoFilterDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cidades: string[];
  produtos: PedidosAdmin["produtos"];
  total?: number;
}

export function PedidoFilterDialog({ open, onOpenChange, cidades, produtos, total }: PedidoFilterDialogProps) {
  const { filter, patch, clear } = usePedidoFilterStore();
  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange} title="Filtros">
      <PlaceFilter value={filter} cidades={cidades} onChange={patch} />
      <FilterSelect
        label="Produto"
        placeholder="Todos"
        value={filter.produtoId}
        options={produtos.map((produto) => ({ value: produto.id, label: produto.nome }))}
        onChange={(produtoId) => patch({ produtoId })}
      />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Pedido de">
          {(control) => <Input {...control} type="date" max={filter.ate} value={filter.de ?? ""} onChange={(event) => patch({ de: event.target.value || undefined })} />}
        </Field>
        <Field label="Pedido até">
          {(control) => <Input {...control} type="date" min={filter.de} value={filter.ate ?? ""} onChange={(event) => patch({ ate: event.target.value || undefined })} />}
        </Field>
      </div>
      <UnpaidFilter value={filter.semPagarDias} onChange={(semPagarDias) => patch({ semPagarDias, status: semPagarDias ? "aguardando" : filter.status })} />
      <Button block onClick={() => onOpenChange(false)}>
        {total === undefined ? "Ver pedidos" : `Ver ${pluralize(total, "pedido", "pedidos")}`}
      </Button>
      <Button block variant="outline" size="md" onClick={clear}>
        Limpar filtros
      </Button>
    </ResponsiveDialog>
  );
}
