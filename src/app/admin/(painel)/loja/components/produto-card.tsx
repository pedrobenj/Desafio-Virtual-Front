"use client";

import { Pencil } from "lucide-react";
import { saveProdutoAction } from "@/app/actions/admin-vendas.actions";
import { ProductArt } from "@/components/brand/product-art";
import { Button } from "@/components/ui/button";
import { SwitchRow } from "@/components/ui/switch-row";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { formatMoney, formatNumber } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import type { ProdutoAdmin } from "@/types/loja.interface";

interface ProdutoCardProps {
  produto: ProdutoAdmin;
  onEdit: () => void;
}

export function ProdutoCard({ produto, onEdit }: ProdutoCardProps) {
  const { id, nome, precoCentavos, estoque, ativo } = produto;
  const toggle = useActionMutation((next: boolean) => saveProdutoAction(id, { nome, precoCentavos, estoque, ativo: next }), {
    invalidate: queryKeys.admin.produtos,
    successMessage: (data) => (data.ativo ? `${nome} à venda.` : `${nome} fora da loja.`),
  });
  return (
    <li className="bg-surface rounded-card flex flex-col gap-3 p-4 shadow-[0_1px_0_var(--edge)]">
      <div className="flex items-center gap-3">
        <ProductArt ilustracao={produto.ilustracao} className="size-[72px]" />
        <div className="min-w-0">
          <h2 className="text-xl font-bold">{nome}</h2>
          <p className="text-muted">
            {formatMoney(precoCentavos)}, {estoque ? `${formatNumber(estoque)} em estoque` : "sem estoque"}
          </p>
        </div>
      </div>
      <SwitchRow
        label="À venda"
        checked={toggle.isPending ? toggle.variables : ativo}
        disabled={toggle.isPending || (estoque === 0 && !ativo)}
        onCheckedChange={(next) => toggle.mutate(next)}
      />
      <Button variant="outline" size="md" onClick={onEdit}>
        <Pencil aria-hidden="true" /> Editar
      </Button>
    </li>
  );
}
