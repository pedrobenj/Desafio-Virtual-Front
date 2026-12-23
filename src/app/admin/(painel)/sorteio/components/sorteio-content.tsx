"use client";

import { Dices } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useState } from "react";
import { createSorteioAction, fetchSorteiosAction } from "@/app/actions/admin-resultados.actions";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useAdminQuery } from "@/hooks/data/use-admin-query";
import { useInscricoes } from "@/hooks/data/use-inscricoes";
import { useIdempotencyKey } from "@/hooks/use-idempotency-key";
import { queryKeys } from "@/lib/utils/query-keys";
import { withSuspense } from "@/lib/utils/with-suspense";
import { DrawStage } from "./draw-stage";
import { SorteioHistory } from "./sorteio-history";

const SUSPENSE_SECONDS = 3;

interface SorteioContentProps {
  desafioId: string;
}

export function SorteioContent({ desafioId }: SorteioContentProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const [revealedId, setRevealedId] = useState<string | null>(null);
  const reduced = useReducedMotion();
  // Nomes que passam na tela antes da revelação.
  const participantes = useInscricoes({ desafioId, ativas: true, limite: 24 });
  const idempotency = useIdempotencyKey();
  const query = useAdminQuery(queryKeys.admin.sorteios(desafioId), () => fetchSorteiosAction(desafioId));
  const draw = useActionMutation(() => withSuspense(createSorteioAction(desafioId, idempotency.current()), SUSPENSE_SECONDS * 1000), {
    invalidate: queryKeys.admin.sorteios(desafioId),
    onSuccess: () => idempotency.renew(),
    onError: (error) => {
      if ("status" in error && error.status !== 0) idempotency.renew();
    },
  });
  const isRevealing = !reduced && draw.data !== undefined && draw.data.id !== revealedId;
  const isBusy = draw.isPending || isRevealing;
  return (
    <QueryState query={query} skeleton={<SkeletonList count={2} itemClassName="h-60" />}>
      {({ items, elegiveisAgora }) => (
        <>
          <DrawStage
            sorteio={draw.data ?? items[0] ?? null}
            isDrawing={draw.isPending}
            isRevealing={isRevealing}
            isNew={draw.isSuccess}
            elegiveis={elegiveisAgora}
            seconds={SUSPENSE_SECONDS}
            names={participantes.data?.items.map((item) => item.participante.nome) ?? []}
            onRevealed={() => setRevealedId(draw.data?.id ?? null)}
          />
          <Button
            variant="highlight"
            className="md:self-start"
            disabled={elegiveisAgora === 0}
            isLoading={isBusy}
            onClick={() => (items.length ? setIsConfirming(true) : draw.mutate(undefined))}
          >
            <Dices aria-hidden="true" /> {isBusy ? "Sorteando..." : items.length ? "Sortear outra pessoa" : "Sortear"}
          </Button>
          <p className="text-muted">Concorrem as inscrições pagas e as cortesias. Todo sorteio fica no histórico.</p>
          {/* O histórico não entrega o nome antes da hora. */}
          <SorteioHistory sorteios={isRevealing ? items.filter((item) => item.id !== draw.data?.id) : items} />
          <ConfirmDialog
            open={isConfirming}
            onOpenChange={setIsConfirming}
            title="Sortear outra pessoa?"
            description="O sorteio anterior continua no histórico, com data e autor."
            confirmLabel="Sortear"
            onConfirm={() => {
              // Fecha antes de sortear, para a contagem aparecer.
              setIsConfirming(false);
              draw.mutate(undefined);
            }}
          />
        </>
      )}
    </QueryState>
  );
}
