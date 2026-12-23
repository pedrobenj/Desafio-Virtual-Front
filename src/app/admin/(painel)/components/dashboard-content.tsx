"use client";

import { BarChart } from "@/components/admin/bar-chart";
import { MeterRow } from "@/components/admin/meter-row";
import { CountUp } from "@/components/motion/count-up";
import { ProgressBar } from "@/components/motion/progress-bar";
import { Card } from "@/components/ui/card";
import { QueryState } from "@/components/ui/query-state";
import { SectionTitle } from "@/components/ui/section-title";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { StatCard } from "@/components/ui/stat-card";
import { StatGrid } from "@/components/ui/stat-grid";
import { useDashboard } from "@/hooks/data/use-dashboard";
import { formatDayLong, formatKm, formatKmValue, formatNumber, formatPercent } from "@/lib/utils/format";

interface DashboardContentProps {
  desafioId: string;
}

export function DashboardContent({ desafioId }: DashboardContentProps) {
  const query = useDashboard(desafioId);
  return (
    <QueryState query={query} skeleton={<SkeletonList count={4} itemClassName="h-40" />}>
      {(data) => {
        const largestGoal = Math.max(...data.participantesPorMeta.map((item) => item.quantidade), 1);
        return (
          <>
            <section className="bg-brand rounded-card p-5 text-white">
              <p className="text-lilac">Quilômetros somados pelo grupo</p>
              <p className="whitespace-nowrap">
                <strong className="display text-[56px] leading-none md:text-[72px]">
                  <CountUp value={data.distanciaMetros} format={(value) => formatKmValue(value, 0)} />
                </strong>
                <span className="display text-cta-soft text-2xl"> km</span>
              </p>
              <ProgressBar value={data.percentualTotal} className="bg-brand-soft my-3 h-2.5" />
              <p>
                {formatPercent(data.percentualTotal)} da meta total de {formatKm(data.metaTotalMetros, 0)}
              </p>
            </section>
            <StatGrid>
              <StatCard label="Inscrições">{formatNumber(data.inscricoes)}</StatCard>
              <StatCard label="Pagas">{formatNumber(data.pagas)}</StatCard>
              <StatCard label="Concluídas">{formatNumber(data.concluidas)}</StatCard>
              <StatCard label="Percentual médio">{formatPercent(data.percentualMedio)}</StatCard>
            </StatGrid>
            <div className="grid gap-4 lg:grid-cols-2">
              <Card className="flex flex-col gap-2">
                <SectionTitle>Km por dia</SectionTitle>
                {data.kmPorDia.length ? (
                  <BarChart
                    title="Km por dia"
                    format={(value) => formatKm(value, 1)}
                    data={data.kmPorDia.map((item) => ({
                      key: item.data,
                      tick: String(Number(item.data.slice(8))),
                      label: formatDayLong(item.data),
                      value: item.distanciaMetros,
                    }))}
                  />
                ) : (
                  <p className="text-muted">Os km aparecem aqui quando o desafio começar.</p>
                )}
              </Card>
              <Card className="flex flex-col gap-3">
                <SectionTitle>Participantes por meta</SectionTitle>
                <ul className="flex flex-col gap-3">
                  {data.participantesPorMeta.map((item) => (
                    <MeterRow
                      key={item.metaMetros}
                      label={formatKm(item.metaMetros)}
                      value={formatNumber(item.quantidade)}
                      percent={(item.quantidade / largestGoal) * 100}
                    />
                  ))}
                </ul>
              </Card>
            </div>
          </>
        );
      }}
    </QueryState>
  );
}
