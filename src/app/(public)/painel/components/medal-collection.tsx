import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/ui/section-title";
import type { PainelInscricao } from "@/types/painel.interface";
import { CollectionMedal } from "./collection-medal";

interface MedalCollectionProps {
  inscricoes: PainelInscricao[];
}

export function MedalCollection({ inscricoes }: MedalCollectionProps) {
  const completed = inscricoes.filter((item) => item.concluida);
  return (
    <Card className="flex flex-col gap-4 p-[18px]">
      <SectionTitle>Minha coleção de medalhas</SectionTitle>
      {completed.length ? (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {completed.map((item) => (
            <CollectionMedal key={item.codigo} inscricao={item} />
          ))}
        </ul>
      ) : (
        <p className="text-muted">Complete a meta de um desafio para guardar a primeira medalha aqui.</p>
      )}
      <Button asChild variant="outline" size="md">
        <Link href="/loja">Medalhas de outras edições</Link>
      </Button>
    </Card>
  );
}
