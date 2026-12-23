"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { usePainel } from "@/hooks/data/use-painel";
import { useRegistroMutations } from "@/hooks/data/use-registro-mutations";
import type { PainelDetalhe, PainelInscricao, MarcoPercentual, RegistroKm } from "@/types/painel.interface";
import { AccessCodeDialog } from "./access-code-dialog";
import { CelebrationDialog } from "./celebration-dialog";
import { ChallengeSwitcher } from "./challenge-switcher";
import { DeliveryCard } from "./delivery-card";
import { MilestoneMessage } from "./milestone-message";
import { PainelActions } from "./painel-actions";
import { PainelStats } from "./painel-stats";
import { ProgressHero } from "./progress-hero";
import { RunFormDialog } from "./run-form-dialog";
import { RunHistory } from "./run-history";
import { ShareDialog } from "./share-dialog";

interface PainelViewProps {
  initial: PainelDetalhe;
  inscricoes: PainelInscricao[];
}

type PendingAction = { type: "form"; registro: RegistroKm | null } | { type: "delete"; registro: RegistroKm };

export function PainelView({ initial, inscricoes }: PainelViewProps) {
  const { data: painel, refetch } = usePainel(initial);
  const [form, setForm] = useState<{ registro: RegistroKm | null } | null>(null);
  const [pending, setPending] = useState<PendingAction | null>(null);
  const [milestone, setMilestone] = useState<MarcoPercentual | null>(null);
  const [isSharing, setIsSharing] = useState(false);
  const { save, remove } = useRegistroMutations(painel.codigo, {
    onSaved: (marcos) => {
      setForm(null);
      const top = marcos.at(-1);
      if (top) setMilestone(top);
      return Boolean(top);
    },
  });

  const run = (action: PendingAction) => {
    if (action.type === "form") setForm({ registro: action.registro });
    else remove.mutate(action.registro.id);
  };
  // Ver pede só o WhatsApp; mudar km pede também o código.
  const request = (action: PendingAction) => (painel.nivelAcesso === "escrita" ? run(action) : setPending(action));

  return (
    <>
      <ChallengeSwitcher current={painel.codigo} inscricoes={inscricoes} />
      <div className="grid gap-[18px] md:grid-cols-2 md:items-start">
        <div className="flex flex-col gap-[18px]">
          <Reveal>
            <ProgressHero painel={painel} />
          </Reveal>
          <Reveal order={1}>
            <MilestoneMessage percentual={painel.progresso.percentual} />
          </Reveal>
          {painel.lancamento.permitido ? (
            <Reveal order={1}>
              <Button block variant="highlight" onClick={() => request({ type: "form", registro: null })}>
                <Plus aria-hidden="true" /> Registrar quilômetros
              </Button>
            </Reveal>
          ) : (
            <Card>
              <p>{painel.lancamento.motivoBloqueio}</p>
              {painel.status === "aguardando_pagamento" && (
                <Button asChild block size="md" className="mt-3">
                  <Link href={`/inscricao/${painel.codigo}`}>Ver pagamento</Link>
                </Button>
              )}
            </Card>
          )}
        </div>
        <div className="flex flex-col gap-[18px]">
          <Reveal order={2}>
            <PainelStats painel={painel} />
          </Reveal>
          {painel.entrega && <DeliveryCard entrega={painel.entrega} />}
          <Reveal order={3}>
            <PainelActions painel={painel} onShare={() => setIsSharing(true)} />
          </Reveal>
          <Reveal order={4}>
            <RunHistory
              registros={painel.registros}
              canEdit={painel.lancamento.permitido && painel.lancamento.podeCorrigir}
              onEdit={(registro) => request({ type: "form", registro })}
              onDelete={(registro) => request({ type: "delete", registro })}
            />
          </Reveal>
        </div>
      </div>

      <RunFormDialog
        key={form ? (form.registro?.id ?? "novo") : "fechado"}
        open={form !== null}
        onOpenChange={(open) => !open && setForm(null)}
        registro={form?.registro ?? null}
        regras={painel.lancamento}
        isSaving={save.isPending}
        error={save.error?.message}
        onSubmit={(values) => save.mutate({ id: form?.registro?.id ?? null, ...values })}
      />
      <AccessCodeDialog
        open={pending !== null}
        onOpenChange={(open) => !open && setPending(null)}
        onConfirmed={() => {
          const action = pending;
          setPending(null);
          void refetch();
          if (action) run(action);
        }}
      />
      <CelebrationDialog
        painel={painel}
        milestone={milestone}
        onClose={() => setMilestone(null)}
        onShare={() => {
          setMilestone(null);
          setIsSharing(true);
        }}
      />
      <ShareDialog open={isSharing} onOpenChange={setIsSharing} painel={painel} />
    </>
  );
}
