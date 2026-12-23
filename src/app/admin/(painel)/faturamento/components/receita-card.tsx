import { MeterRow } from "@/components/admin/meter-row";
import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/ui/section-title";
import { formatMoney } from "@/lib/utils/format";

interface ReceitaCardProps {
  title: string;
  rows: { key: string; label: string; detail?: string; cents: number }[];
}

export function ReceitaCard({ title, rows }: ReceitaCardProps) {
  const max = Math.max(...rows.map((row) => row.cents), 1);
  return (
    <Card className="flex flex-col gap-3">
      <SectionTitle>{title}</SectionTitle>
      <ul className="flex flex-col gap-3.5">
        {rows.map((row) => (
          <MeterRow key={row.key} label={row.label} detail={row.detail} value={formatMoney(row.cents)} percent={(row.cents / max) * 100} />
        ))}
      </ul>
    </Card>
  );
}
