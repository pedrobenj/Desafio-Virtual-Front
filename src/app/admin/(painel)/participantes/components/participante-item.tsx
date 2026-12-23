"use client";

import { formatKm, formatPhone, initials, pluralize } from "@/lib/utils/format";
import type { ParticipanteResumo } from "@/types/participante.interface";

interface ParticipanteItemProps {
  participante: ParticipanteResumo;
  onOpen: () => void;
}

export function ParticipanteItem({ participante, onOpen }: ParticipanteItemProps) {
  return (
    <li>
      <button type="button" onClick={onOpen} className="bg-surface rounded-card flex h-full w-full items-center gap-3 p-3.5 text-left shadow-[0_1px_0_var(--edge)]">
        <span aria-hidden="true" className="bg-surface-muted text-brand grid size-11 flex-none place-items-center rounded-full font-bold">
          {initials(participante.nome)}
        </span>
        <span className="min-w-0 flex-1">
          <strong className="block truncate text-lg">{participante.nome}</strong>
          <span className="text-muted block text-[15px]">
            {participante.cidade}, {pluralize(participante.desafios, "desafio", "desafios")}
            <br />
            {formatPhone(participante.whatsapp)}
          </span>
        </span>
        <strong className="flex-none tabular-nums">{formatKm(participante.distanciaMetros, 1)}</strong>
      </button>
    </li>
  );
}
