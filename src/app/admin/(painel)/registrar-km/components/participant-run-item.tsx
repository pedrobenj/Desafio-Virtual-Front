"use client";

import { ProgressBar } from "@/components/motion/progress-bar";
import { formatKm, formatPercent, formatPhone } from "@/lib/utils/format";
import type { InscricaoAdmin } from "@/types/admin-inscricao.interface";

interface ParticipantRunItemProps {
  inscricao: InscricaoAdmin;
  onSelect: () => void;
}

export function ParticipantRunItem({ inscricao, onSelect }: ParticipantRunItemProps) {
  const { participante, progresso, lancamento } = inscricao;
  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        disabled={!lancamento.permitido}
        className="bg-surface rounded-card flex h-full w-full flex-col gap-2 p-4 text-left shadow-[0_1px_0_var(--edge)] transition-transform active:scale-[.98] disabled:active:scale-100"
      >
        <span className="flex justify-between gap-3">
          <strong className="min-w-0 truncate text-lg">{participante.nome}</strong>
          <strong className="flex-none">{formatPercent(Math.floor(progresso.percentual))}</strong>
        </span>
        <ProgressBar value={progresso.percentual} />
        <span className="text-muted flex flex-wrap justify-between gap-x-3 text-[15px]">
          <span>{formatPhone(participante.whatsapp)}</span>
          <span>
            {formatKm(progresso.distanciaMetros)} de {formatKm(progresso.metaMetros)}
          </span>
        </span>
        {!lancamento.permitido && <span className="text-[15px] font-semibold">{lancamento.motivoBloqueio}</span>}
      </button>
    </li>
  );
}
