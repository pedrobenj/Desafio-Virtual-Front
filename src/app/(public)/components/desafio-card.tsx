import Link from "next/link";
import { ChallengeCover } from "@/components/brand/challenge-cover";
import { ProgressBar } from "@/components/motion/progress-bar";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { Badge } from "@/components/ui/badge";
import { DESAFIO_STATUS_LABEL } from "@/enums/desafio-status.enum";
import { formatKmValue, formatMoney, formatPeriod } from "@/lib/utils/format";
import { seatsLabel, seatsPercent } from "@/lib/utils/seats";
import { desafioTone } from "@/lib/utils/status-tone";
import type { DesafioResumo } from "@/types/desafio.interface";

interface DesafioCardProps {
  desafio: DesafioResumo;
  order: number;
}

export function DesafioCard({ desafio, order }: DesafioCardProps) {
  const metas = desafio.metasMetros;
  return (
    <RevealOnScroll as="li" order={order}>
      <Link
        href={`/desafios/${desafio.slug}`}
        className="group bg-surface rounded-card block h-full overflow-hidden transition-transform duration-200 hover:-translate-y-1 active:scale-[.98]"
      >
        <span className="relative block h-32 overflow-hidden">
          <ChallengeCover capa={desafio.capa} className="transition-transform duration-300 group-hover:scale-105" />
          <Badge tone={desafioTone[desafio.status]} className="absolute top-3 left-3">
            {DESAFIO_STATUS_LABEL[desafio.status]}
          </Badge>
        </span>
        <span className="block px-[18px] pt-4 pb-[18px]">
          <strong className="display block text-[26px] leading-none">{desafio.nome}</strong>
          <span className="text-muted mt-1.5 block">
            {formatPeriod(desafio.inicio, desafio.fim)}, de {formatKmValue(Math.min(...metas))} a{" "}
            {formatKmValue(Math.max(...metas))} km
          </span>
          <ProgressBar value={seatsPercent(desafio)} className="mt-3 mb-2" />
          <span className="flex flex-wrap justify-between gap-x-3">
            <span>{seatsLabel(desafio)}</span>
            <strong>{formatMoney(desafio.precoCentavos)}</strong>
          </span>
        </span>
      </Link>
    </RevealOnScroll>
  );
}
