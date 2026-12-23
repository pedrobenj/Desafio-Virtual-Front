"use client";

import { EmptyState } from "@/components/ui/empty-state";
import type { Modalidade } from "@/enums/modalidade.enum";
import type { Ranking } from "@/types/ranking.interface";
import { CategoryPicker } from "./category-picker";
import { Podium } from "./podium";
import { RankingRow } from "./ranking-row";

interface RankingBoardProps {
  ranking: Ranking;
  onCategoryChange: (category: { metaMetros: number; modalidade: Modalidade }) => void;
}

export function RankingBoard({ ranking, onCategoryChange }: RankingBoardProps) {
  return (
    <div className="flex flex-col gap-4">
      <CategoryPicker {...ranking} onChange={onCategoryChange} />
      {ranking.items.length ? (
        <>
          <Podium items={ranking.items.slice(0, 3)} />
          <ol start={4} className="flex flex-col gap-2">
            {ranking.items.slice(3).map((item) => (
              <RankingRow key={item.posicao} item={item} />
            ))}
          </ol>
        </>
      ) : (
        <EmptyState title="Ninguém por aqui ainda" description="Assim que alguém lançar km nesta meta, a posição aparece. Veja outra meta acima." />
      )}
    </div>
  );
}
