"use client";

import { FormatButtons } from "@/components/admin/format-buttons";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { useExport } from "@/hooks/data/use-export";
import { pluralize } from "@/lib/utils/format";
import type { PedidoFilter } from "@/stores/pedido-filter.store";

interface ExportPedidosDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  total: number;
  filtro: PedidoFilter;
}

export function ExportPedidosDialog({ open, onOpenChange, total, filtro }: ExportPedidosDialogProps) {
  const exportFile = useExport(() => onOpenChange(false));
  const filtros = Object.fromEntries(Object.entries(filtro).filter(([, value]) => value !== undefined));
  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange} title="Exportar pedidos" description={`Sai com ${pluralize(total, "pedido", "pedidos")}, já com os filtros.`}>
      <FormatButtons isLoading={exportFile.isPending} disabled={total === 0} onSelect={(formato) => exportFile.mutate({ tipo: "pedidos", formato, filtros })} />
    </ResponsiveDialog>
  );
}
