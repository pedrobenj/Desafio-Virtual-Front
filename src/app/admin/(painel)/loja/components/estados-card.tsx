"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/ui/section-title";
import type { PedidosAdmin } from "@/types/loja.interface";
import { EstadoRow } from "./estado-row";

const VISIBLE = 5;

interface EstadosCardProps {
  estados: PedidosAdmin["resumo"]["porUf"];
  selected: string | undefined;
  onSelect: (uf: string | undefined) => void;
}

/** Para onde vão os pedidos. Tocar em um estado filtra a lista; tocar de novo volta. */
export function EstadosCard({ estados, selected, onSelect }: EstadosCardProps) {
  const [showAll, setShowAll] = useState(false);
  if (!estados.length) return null;
  const largest = Math.max(...estados.map((item) => item.pedidos));
  // O estado escolhido nunca fica escondido atrás de "ver todos".
  const visible = estados.filter((item, index) => showAll || index < VISIBLE || item.uf === selected);
  return (
    <Card className="flex flex-col gap-2">
      <SectionTitle>Por estado</SectionTitle>
      <ul className="-mx-2 flex flex-col">
        {visible.map((item) => (
          <EstadoRow
            key={item.uf}
            estado={item}
            percent={(item.pedidos / largest) * 100}
            isSelected={item.uf === selected}
            onSelect={() => onSelect(item.uf === selected ? undefined : item.uf)}
          />
        ))}
      </ul>
      {estados.length > VISIBLE && (
        <Button variant="soft" size="sm" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Ver menos" : `Ver os ${estados.length} estados`}
        </Button>
      )}
    </Card>
  );
}
