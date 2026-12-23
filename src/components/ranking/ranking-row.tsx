import { formatKm } from "@/lib/utils/format";
import type { RankingItem } from "@/types/ranking.interface";

interface RankingRowProps {
  item: RankingItem;
}

export function RankingRow({ item }: RankingRowProps) {
  return (
    <li className="bg-surface flex min-h-14 items-center gap-3 rounded-2xl px-4 py-2 shadow-[0_1px_0_var(--edge)]">
      <strong className="display w-10 flex-none text-2xl">{item.posicao}º</strong>
      <span className="min-w-0 flex-1 truncate font-semibold">{item.nome}</span>
      <strong className="flex-none tabular-nums">{formatKm(item.distanciaMetros, 1)}</strong>
    </li>
  );
}
