"use client";

import { Ellipsis } from "lucide-react";
import { StatusPicker } from "@/components/admin/status-picker";
import { AnimatedItem } from "@/components/motion/animated-item";
import { Button } from "@/components/ui/button";
import { WhatsappButton } from "@/components/ui/whatsapp-button";
import { INSCRICAO_STATUS, INSCRICAO_STATUS_LABEL } from "@/enums/inscricao-status.enum";
import { useInscricaoStatus } from "@/hooks/data/use-inscricao-status";
import { formatDay, formatKm, formatMoney, formatPhone } from "@/lib/utils/format";
import { inscricaoTone } from "@/lib/utils/status-tone";
import type { InscricaoAdmin } from "@/types/admin-inscricao.interface";

interface InscricaoItemProps {
  inscricao: InscricaoAdmin;
  onOpen: () => void;
}

export function InscricaoItem({ inscricao, onOpen }: InscricaoItemProps) {
  const change = useInscricaoStatus();
  const { participante, desafio, progresso, status } = inscricao;
  return (
    <AnimatedItem className="bg-surface rounded-card flex flex-col gap-3 p-4 shadow-[0_1px_0_var(--edge)]">
      <button type="button" onClick={onOpen} className="flex-1 text-left">
        <strong className="text-lg leading-tight">{participante.nome}</strong>
        <span className="text-muted mt-0.5 block text-[15px]">
          {desafio.nome}, {formatKm(progresso.metaMetros)}, {formatMoney(inscricao.valorCentavos)}
          <br />
          {formatPhone(participante.whatsapp)}, {formatDay(inscricao.data)}
        </span>
      </button>
      <div className="flex gap-2">
        <StatusPicker
          title="Status da inscrição"
          status={status}
          statuses={INSCRICAO_STATUS}
          labels={INSCRICAO_STATUS_LABEL}
          tones={inscricaoTone}
          isSaving={change.isPending}
          onChange={(to) => change.mutate({ id: inscricao.id, from: status, to })}
        />
        <WhatsappButton name={participante.nome} phone={participante.whatsapp} />
        <Button variant="soft" size="icon" aria-label={`Mais ações de ${participante.nome}`} onClick={onOpen}>
          <Ellipsis aria-hidden="true" />
        </Button>
      </div>
    </AnimatedItem>
  );
}
