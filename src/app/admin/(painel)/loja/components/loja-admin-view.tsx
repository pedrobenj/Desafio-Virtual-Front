"use client";

import { useState } from "react";
import { Segmented } from "@/components/ui/segmented";
import { PedidosTab } from "./pedidos-tab";
import { ProdutosTab } from "./produtos-tab";

const TABS = [
  { value: "pedidos", label: "Pedidos" },
  { value: "produtos", label: "Produtos" },
] as const;

export function LojaAdminView() {
  const [tab, setTab] = useState<(typeof TABS)[number]["value"]>("pedidos");
  return (
    <>
      <Segmented label="Loja" options={TABS} value={tab} onChange={setTab} />
      {tab === "pedidos" ? <PedidosTab /> : <ProdutosTab />}
    </>
  );
}
