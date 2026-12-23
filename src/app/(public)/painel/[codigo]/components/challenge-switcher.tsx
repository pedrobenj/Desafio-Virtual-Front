"use client";

import { useRouter } from "next/navigation";
import { OptionPicker } from "@/components/ui/option-picker";
import { DESAFIO_STATUS_LABEL } from "@/enums/desafio-status.enum";
import { formatPeriod } from "@/lib/utils/format";
import type { PainelInscricao } from "@/types/painel.interface";

interface ChallengeSwitcherProps {
  current: string;
  inscricoes: PainelInscricao[];
}

export function ChallengeSwitcher({ current, inscricoes }: ChallengeSwitcherProps) {
  const router = useRouter();
  return (
    <OptionPicker
      title="Selecionar desafio"
      value={current}
      onChange={(codigo) => router.push(`/painel/${codigo}`)}
      options={inscricoes.map((item) => ({
        value: item.codigo,
        label: item.desafio.nome,
        detail: `${formatPeriod(item.desafio.inicio, item.desafio.fim)}, ${DESAFIO_STATUS_LABEL[item.desafio.status].toLowerCase()}`,
      }))}
    />
  );
}
