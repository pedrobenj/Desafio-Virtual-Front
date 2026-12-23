"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { fetchProdutosAction } from "@/app/actions/admin-vendas.actions";
import { LowStockChips } from "@/components/admin/low-stock-chips";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { useAdminQuery } from "@/hooks/data/use-admin-query";
import { queryKeys } from "@/lib/utils/query-keys";
import { useStockFilterStore } from "@/stores/stock-filter.store";
import type { ProdutoAdmin } from "@/types/loja.interface";
import { ProdutoCard } from "./produto-card";
import { ProdutoFormDialog } from "./produto-form-dialog";

export function ProdutosTab() {
  const query = useAdminQuery(queryKeys.admin.produtos, fetchProdutosAction);
  const { onlyLowProducts, setOnlyLowProducts } = useStockFilterStore();
  const [form, setForm] = useState<{ produto: ProdutoAdmin | null } | null>(null);
  return (
    <>
      <Button className="md:self-start" onClick={() => setForm({ produto: null })}>
        <Plus aria-hidden="true" /> Novo produto
      </Button>
      <LowStockChips onlyLow={onlyLowProducts} onChange={setOnlyLowProducts} />
      <QueryState
        query={query}
        skeleton={<SkeletonList count={3} itemClassName="h-40" />}
        isEmpty={(items) => items.length === 0}
        empty={<EmptyState title="Nenhum produto" description="Cadastre camisas, garrafas e o que mais quiser vender." />}
      >
        {(items) => {
          const visible = items.filter((produto) => !onlyLowProducts || produto.estoqueBaixo);
          if (!visible.length) return <EmptyState title="Estoque em dia" description="Nenhum produto à venda está acabando." />;
          return (
            <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {visible.map((produto) => (
                <ProdutoCard key={produto.id} produto={produto} onEdit={() => setForm({ produto })} />
              ))}
            </ul>
          );
        }}
      </QueryState>
      {form && <ProdutoFormDialog key={form.produto?.id ?? "novo"} produto={form.produto} onClose={() => setForm(null)} />}
    </>
  );
}
