"use client";

import { Segmented } from "@/components/ui/segmented";
import { useStockFilterStore } from "@/stores/stock-filter.store";
import { PedidosTab } from "./pedidos-tab";
import { ProdutosTab } from "./produtos-tab";

const TABS = [
  { value: "pedidos", label: "Pedidos" },
  { value: "produtos", label: "Produtos" },
] as const;

export function LojaAdminView() {
  const { lojaTab: tab, setLojaTab: setTab } = useStockFilterStore();
  return (
    <>
      <Segmented label="Loja" options={TABS} value={tab} onChange={setTab} />
      {tab === "pedidos" ? <PedidosTab /> : <ProdutosTab />}
    </>
  );
}
