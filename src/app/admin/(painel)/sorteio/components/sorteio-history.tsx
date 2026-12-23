import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/ui/section-title";
import { formatInstant, pluralize } from "@/lib/utils/format";
import type { Sorteio } from "@/types/resultado.interface";

interface SorteioHistoryProps {
  sorteios: Sorteio[];
}

export function SorteioHistory({ sorteios }: SorteioHistoryProps) {
  if (!sorteios.length) return null;
  return (
    <Card>
      <SectionTitle>Histórico</SectionTitle>
      <ol className="divide-track divide-y">
        {sorteios.map((sorteio) => (
          <li key={sorteio.id} className="py-3">
            <strong>{sorteio.ganhador.nome}</strong>
            <span className="text-muted block text-[15px]">
              {formatInstant(sorteio.realizadoEm)}, por {sorteio.autor}, entre {pluralize(sorteio.elegiveis, "inscrição", "inscrições")}
            </span>
          </li>
        ))}
      </ol>
    </Card>
  );
}
