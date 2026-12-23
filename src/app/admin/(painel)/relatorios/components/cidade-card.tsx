import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/ui/section-title";
import type { EntregaStatus } from "@/enums/entrega-status.enum";
import type { BulkSelection } from "@/hooks/use-bulk-selection";
import type { Entrega } from "@/types/resultado.interface";
import { EntregaRow } from "./entrega-row";

interface CidadeCardProps {
  cidade: string;
  entregas: Entrega[];
  showDesafio: boolean;
  /** Presente enquanto a pessoa marca várias. */
  selection?: BulkSelection<EntregaStatus>;
  isSaving: boolean;
}

export function CidadeCard({ cidade, entregas, showDesafio, selection, isSaving }: CidadeCardProps) {
  return (
    <Card>
      <SectionTitle>{cidade}</SectionTitle>
      <ul className="divide-track divide-y">
        {entregas.map((entrega) => (
          <EntregaRow key={entrega.inscricaoId} entrega={entrega} showDesafio={showDesafio} selection={selection} isSaving={isSaving} />
        ))}
      </ul>
    </Card>
  );
}
