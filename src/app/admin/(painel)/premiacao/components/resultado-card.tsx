"use client";

import { Trophy } from "lucide-react";
import { useState } from "react";
import { publishPremiacaoAction } from "@/app/actions/admin-resultados.actions";
import { Confetti } from "@/components/motion/confetti";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { formatDay, formatInstant, formatKm } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import type { Premiacao } from "@/types/resultado.interface";

function describe({ desafio, publicadaEm }: Premiacao): {
  title: string;
  text: string;
} {
  if (publicadaEm)
    return {
      title: "Resultado publicado",
      text: `Publicado em ${formatInstant(publicadaEm)}.`,
    };
  if (desafio.status === "finalizado")
    return {
      title: "Pronto para premiar",
      text: `O desafio terminou em ${formatDay(desafio.fim)}.`,
    };
  if (desafio.status === "em_breve")
    return {
      title: "Ainda não começou",
      text: `Começa em ${formatDay(desafio.inicio)}.`,
    };
  return {
    title: "Resultado parcial",
    text: `O desafio vai até ${formatDay(desafio.fim)}. As posições ainda podem mudar.`,
  };
}

interface ResultadoCardProps {
  premiacao: Premiacao;
  onPublished: () => void;
}

export function ResultadoCard({ premiacao, onPublished }: ResultadoCardProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const { title, text } = describe(premiacao);
  const publish = useActionMutation(
    () =>
      publishPremiacaoAction(premiacao.desafio.id, {
        metaMetros: premiacao.metaMetros,
        modalidade: premiacao.modalidade,
      }),
    {
      invalidate: queryKeys.admin.all,
      successMessage: "Resultado publicado.",
      onSuccess: () => {
        setIsConfirming(false);
        onPublished();
      },
      onError: () => setIsConfirming(false),
    },
  );
  return (
    <section className="bg-panel rounded-card relative flex flex-col gap-2 overflow-hidden p-5 text-white">
      {publish.isSuccess && <Confetti pieces={24} />}
      <strong className="display text-[32px]">{title}</strong>
      <p className="text-lilac">{text}</p>
      {premiacao.podePublicar && (
        <Button variant="highlight" className="mt-2 md:self-start" onClick={() => setIsConfirming(true)}>
          <Trophy aria-hidden="true" /> Publicar resultado
        </Button>
      )}
      <ConfirmDialog
        open={isConfirming}
        onOpenChange={setIsConfirming}
        title="Publicar resultado?"
        description={`Vale para a meta de ${formatKm(premiacao.metaMetros)} do ${premiacao.desafio.nome}. Confira os três primeiros antes.`}
        confirmLabel="Publicar resultado"
        isLoading={publish.isPending}
        onConfirm={() => publish.mutate(undefined)}
      />
    </section>
  );
}
