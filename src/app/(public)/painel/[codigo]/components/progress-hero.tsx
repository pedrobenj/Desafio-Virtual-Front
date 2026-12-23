"use client";

import { CountUp } from "@/components/motion/count-up";
import { MedalProgress } from "@/components/motion/medal-progress";
import { RunnerTrack } from "@/components/motion/runner-track";
import { formatKm, formatKmValue, formatPercent } from "@/lib/utils/format";
import type { PainelDetalhe } from "@/types/painel.interface";

interface ProgressHeroProps {
  painel: PainelDetalhe;
}

export function ProgressHero({ painel }: ProgressHeroProps) {
  const { progresso, ranking } = painel;
  return (
    <section className="bg-panel on-panel relative overflow-hidden rounded-[26px] px-[18px] pt-[18px] pb-2">
      <h1 className="sr-only">Meu progresso no {painel.desafio.nome}</h1>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-muted">
            {painel.participanteNome}
            {ranking && `, ${ranking.posicao}º de ${ranking.total}`}
          </p>
          <p className="whitespace-nowrap">
            <strong className="display text-[clamp(3.5rem,19vw,4.5rem)] leading-[.9] md:text-[4.5rem]">
              <CountUp value={progresso.distanciaMetros} format={(value) => formatKmValue(value, 1)} />
            </strong>
            <span className="display text-cta-soft text-[28px]"> km</span>
          </p>
          <p className="mt-1 text-[17px]">
            {formatPercent(Math.floor(progresso.percentual))} da meta de {formatKm(progresso.metaMetros)}
          </p>
        </div>
        <MedalProgress percent={progresso.percentual} ilustracao={painel.desafio.capa.ilustracao} className="-mt-[18px] w-[92px] flex-none" />
      </div>
      <div className="-mx-[18px]">
        <RunnerTrack percent={progresso.percentual} />
      </div>
    </section>
  );
}
