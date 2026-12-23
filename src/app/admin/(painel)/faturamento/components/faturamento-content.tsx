"use client";

import { BarChart } from "@/components/admin/bar-chart";
import { FormatButtons } from "@/components/admin/format-buttons";
import { Card } from "@/components/ui/card";
import { ChipGroup } from "@/components/ui/chip-group";
import { SectionTitle } from "@/components/ui/section-title";
import { FORMA_PAGAMENTO_LABEL } from "@/enums/forma-pagamento.enum";
import { ORIGEM_RECEITA_LABEL } from "@/enums/origem-receita.enum";
import { useExport } from "@/hooks/data/use-export";
import { formatMoney, formatMonth, pluralize } from "@/lib/utils/format";
import type { Faturamento } from "@/types/venda.interface";
import { AguardandoCard } from "./aguardando-card";
import { ReceitaCard } from "./receita-card";

interface FaturamentoContentProps {
  faturamento: Faturamento;
  mes: string | null;
  onMonthChange: (mes: string | null) => void;
}

export function FaturamentoContent({ faturamento, mes, onMonthChange }: FaturamentoContentProps) {
  const exportFile = useExport();
  const { porMes, porOrigem, porForma, porDesafio, aguardando } = faturamento;
  const hasManyYears = new Set(porMes.map((item) => item.mes.slice(0, 4))).size > 1;
  const monthLabel = (month: string) => (hasManyYears ? `${formatMonth(month)} de ${month.slice(0, 4)}` : formatMonth(month));
  return (
    <>
      <ChipGroup<string | null>
        label="Mês"
        options={[{ value: null, label: "Tudo" }, ...porMes.toReversed().map((item) => ({ value: item.mes, label: monthLabel(item.mes) }))]}
        isSelected={(value) => value === mes}
        onSelect={onMonthChange}
      />
      <section className="bg-brand rounded-card p-5 text-white">
        <h2 className="text-lilac">{faturamento.mes ? `Recebido em ${monthLabel(faturamento.mes)}` : "Recebido no total"}</h2>
        <strong className="display block text-[42px]">{formatMoney(faturamento.totalCentavos)}</strong>
        <p className="text-lilac">
          {pluralize(faturamento.pagamentos, "pagamento", "pagamentos")}, média de {formatMoney(faturamento.mediaCentavos)}
        </p>
      </section>
      {aguardando.inscricoes > 0 && <AguardandoCard aguardando={aguardando} />}
      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        <Card>
          <SectionTitle>Por mês</SectionTitle>
          <BarChart
            title="Recebido por mês"
            data={porMes.map((item) => ({ key: item.mes, tick: formatMonth(item.mes).slice(0, 3), label: monthLabel(item.mes), value: item.totalCentavos }))}
            format={formatMoney}
            selectedKey={mes}
            onSelect={onMonthChange}
          />
        </Card>
        <ReceitaCard title="De onde veio" rows={porOrigem.map((item) => ({ key: item.origem, label: ORIGEM_RECEITA_LABEL[item.origem], cents: item.totalCentavos }))} />
        <ReceitaCard title="Pix e cartão" rows={porForma.map((item) => ({ key: item.forma, label: FORMA_PAGAMENTO_LABEL[item.forma], cents: item.totalCentavos }))} />
        {porDesafio.length > 0 && (
          <ReceitaCard
            title="Inscrições por desafio"
            rows={porDesafio.map((item) => ({
              key: item.desafioId,
              label: item.nome,
              detail: pluralize(item.inscricoes, "inscrição paga", "inscrições pagas"),
              cents: item.totalCentavos,
            }))}
          />
        )}
      </div>
      <Card className="flex flex-col gap-3">
        <SectionTitle>Exportar</SectionTitle>
        <FormatButtons
          isLoading={exportFile.isPending}
          onSelect={(formato) => exportFile.mutate({ tipo: "faturamento", formato, ...(mes && { filtros: { mes } }) })}
        />
      </Card>
    </>
  );
}
