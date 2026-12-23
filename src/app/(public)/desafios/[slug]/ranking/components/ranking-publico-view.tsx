"use client";

import { useState } from "react";
import { RankingBoard } from "@/components/ranking/ranking-board";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { useRankingPublico } from "@/hooks/data/use-ranking-publico";
import type { FiltroClassificacao, Ranking } from "@/types/ranking.interface";

interface RankingPublicoViewProps {
  slug: string;
  initial: Ranking;
}

export function RankingPublicoView({ slug, initial }: RankingPublicoViewProps) {
  const [filtro, setFiltro] = useState<FiltroClassificacao>({
    metaMetros: initial.metaMetros,
    modalidade: initial.modalidade,
  });
  const query = useRankingPublico(slug, filtro, initial);
  return (
    <QueryState query={query} skeleton={<SkeletonList count={5} itemClassName="h-14" />}>
      {(ranking) => <RankingBoard ranking={ranking} onCategoryChange={setFiltro} />}
    </QueryState>
  );
}
