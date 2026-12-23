import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/ui/section-title";
import type { Entrega } from "@/types/resultado.interface";
import { EntregaRow } from "./entrega-row";

interface CidadeCardProps {
  cidade: string;
  entregas: Entrega[];
}

export function CidadeCard({ cidade, entregas }: CidadeCardProps) {
  return (
    <Card>
      <SectionTitle>{cidade}</SectionTitle>
      <ul className="divide-track divide-y">
        {entregas.map((entrega) => (
          <EntregaRow key={entrega.inscricaoId} entrega={entrega} />
        ))}
      </ul>
    </Card>
  );
}
