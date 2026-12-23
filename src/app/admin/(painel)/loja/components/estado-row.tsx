"use client";

import { Check } from "lucide-react";
import { ProgressBar } from "@/components/motion/progress-bar";
import { cn } from "@/lib/utils/cn";
import { formatMoney, pluralize } from "@/lib/utils/format";
import { ufName } from "@/lib/utils/uf";
import type { PedidosAdmin } from "@/types/loja.interface";

interface EstadoRowProps {
  estado: PedidosAdmin["resumo"]["porUf"][number];
  /** 0 a 100, em relação ao estado com mais pedidos. */
  percent: number;
  isSelected: boolean;
  onSelect: () => void;
}

export function EstadoRow({ estado, percent, isSelected, onSelect }: EstadoRowProps) {
  return (
    <li>
      <button
        type="button"
        aria-pressed={isSelected}
        onClick={onSelect}
        className={cn("flex w-full flex-col gap-1.5 rounded-xl px-2 py-2.5 text-left transition-colors", isSelected && "bg-surface-muted")}
      >
        <span className="flex items-start justify-between gap-3">
          <span className="min-w-0">
            <strong className="flex items-center gap-1.5">
              {ufName(estado.uf)}
              {isSelected && <Check className="size-4" aria-hidden="true" />}
            </strong>
            <span className="text-muted text-[15px]">
              {pluralize(estado.pedidos, "pedido", "pedidos")}, {pluralize(estado.itens, "item", "itens")}
            </span>
          </span>
          <strong className="flex-none tabular-nums">{formatMoney(estado.totalCentavos)}</strong>
        </span>
        <ProgressBar value={percent} barClassName="bg-chart" />
      </button>
    </li>
  );
}
