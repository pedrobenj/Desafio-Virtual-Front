import { StatCard } from "@/components/ui/stat-card";
import { StatGrid } from "@/components/ui/stat-grid";
import { formatKm } from "@/lib/utils/format";
import type { PainelDetalhe } from "@/types/painel.interface";

interface PainelStatsProps {
  painel: PainelDetalhe;
}

export function PainelStats({ painel }: PainelStatsProps) {
  const { progresso, ranking } = painel;
  return (
    <StatGrid className="md:grid-cols-2">
      <StatCard label="Faltam">{formatKm(progresso.restanteMetros, 1)}</StatCard>
      <StatCard label="Dias restantes">{progresso.diasRestantes}</StatCard>
      <StatCard label="Média necessária">
        {progresso.mediaDiariaMetros === null ? "—" : `${formatKm(progresso.mediaDiariaMetros, 1)}/dia`}
      </StatCard>
      <StatCard label="Posição">{ranking ? `${ranking.posicao}º de ${ranking.total}` : "—"}</StatCard>
    </StatGrid>
  );
}
