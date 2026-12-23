"use client";

import { CountUp } from "@/components/motion/count-up";
import { MilestoneStamp } from "@/components/motion/milestone-stamp";
import { ProgressBar } from "@/components/motion/progress-bar";
import { formatKm, formatPercent, formatPhone } from "@/lib/utils/format";
import type { InscricaoAdmin } from "@/types/admin-inscricao.interface";
import type { MarcoPercentual } from "@/types/painel.interface";

interface ParticipantRunItemProps {
  inscricao: InscricaoAdmin;
  /** Marco recém-atingido, para o carimbo. */
  milestone: MarcoPercentual | null;
  onSelect: () => void;
}

export function ParticipantRunItem({ inscricao, milestone, onSelect }: ParticipantRunItemProps) {
  const { participante, progresso, lancamento } = inscricao;
  return (
    <li className="relative">
      <button
        type="button"
        onClick={onSelect}
        disabled={!lancamento.permitido}
        className="bg-surface rounded-card flex h-full w-full flex-col gap-2 p-4 text-left shadow-[0_1px_0_var(--edge)] transition-transform active:scale-[.98] disabled:active:scale-100"
      >
        <span className="flex justify-between gap-3">
          <strong className="min-w-0 truncate text-lg">{participante.nome}</strong>
          <strong className="flex-none"><CountUp onlyOnChange value={progresso.percentual} format={(value) => formatPercent(Math.floor(value))} /></strong>
        </span>
        <ProgressBar value={progresso.percentual} />
        <span className="text-muted flex flex-wrap justify-between gap-x-3 text-[15px]">
          <span>{formatPhone(participante.whatsapp)}</span>
          <span>
            <CountUp onlyOnChange value={progresso.distanciaMetros} format={(value) => formatKm(value === progresso.distanciaMetros ? value : Math.round(value / 100) * 100)} /> de {formatKm(progresso.metaMetros)}
          </span>
        </span>
        {!lancamento.permitido && <span className="text-[15px] font-semibold">{lancamento.motivoBloqueio}</span>}
      </button>
      <MilestoneStamp milestone={milestone} />
    </li>
  );
}
