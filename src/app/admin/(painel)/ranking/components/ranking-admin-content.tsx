"use client";

import { useState } from "react";
import { RankingBoard } from "@/components/ranking/ranking-board";
import { LoadMore } from "@/components/ui/load-more";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { useRankingAdmin } from "@/hooks/data/use-ranking-admin";
import type { FiltroClassificacao } from "@/types/ranking.interface";

interface RankingAdminContentProps {
  desafioId: string;
}

export function RankingAdminContent({ desafioId }: RankingAdminContentProps) {
  const [filtro, setFiltro] = useState<FiltroClassificacao>({});
  const query = useRankingAdmin(desafioId, filtro);
  return (
    <QueryState query={query} skeleton={<SkeletonList count={5} itemClassName="h-20" />}>
      {(ranking) => (
        <>
          <RankingBoard ranking={ranking} onCategoryChange={setFiltro} />
          <LoadMore hasMore={query.hasNextPage} isLoading={query.isFetchingNextPage} onLoad={() => void query.fetchNextPage()} />
        </>
      )}
    </QueryState>
  );
}
