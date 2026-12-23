import Link from "next/link";
import { ProgressBar } from "@/components/motion/progress-bar";
import { Badge } from "@/components/ui/badge";
import { DESAFIO_STATUS_LABEL } from "@/enums/desafio-status.enum";
import { INSCRICAO_STATUS_LABEL } from "@/enums/inscricao-status.enum";
import { formatKm, formatPercent, formatPeriod } from "@/lib/utils/format";
import { desafioTone, inscricaoTone } from "@/lib/utils/status-tone";
import type { PainelInscricao } from "@/types/painel.interface";

interface InscricaoCardProps {
  inscricao: PainelInscricao;
}

export function InscricaoCard({ inscricao }: InscricaoCardProps) {
  const { desafio, progresso, status } = inscricao;
  const isActive = status === "pago" || status === "cortesia";
  return (
    <li>
      <Link
        href={status === "aguardando_pagamento" ? `/inscricao/${inscricao.codigo}` : `/painel/${inscricao.codigo}`}
        className="bg-surface rounded-card flex h-full flex-col gap-2 p-[18px] transition-transform active:scale-[.98]"
      >
        <Badge tone={isActive ? desafioTone[desafio.status] : inscricaoTone[status]} className="self-start">
          {isActive ? DESAFIO_STATUS_LABEL[desafio.status] : INSCRICAO_STATUS_LABEL[status]}
        </Badge>
        <strong className="display text-[26px]">{desafio.nome}</strong>
        <span className="text-muted">{formatPeriod(desafio.inicio, desafio.fim)}</span>
        <ProgressBar value={progresso.percentual} className="mt-1" />
        <span className="flex justify-between gap-3">
          <span>
            {formatKm(progresso.distanciaMetros)} de {formatKm(progresso.metaMetros)}
          </span>
          <strong>{formatPercent(Math.floor(progresso.percentual))}</strong>
        </span>
      </Link>
    </li>
  );
}
