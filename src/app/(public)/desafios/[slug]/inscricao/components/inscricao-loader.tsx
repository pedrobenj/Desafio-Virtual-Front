import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { getDesafio } from "@/server/api/endpoints/publico";
import { InscricaoWizard } from "./inscricao-wizard";

interface InscricaoLoaderProps {
  params: Promise<{ slug: string }>;
}

export async function InscricaoLoader({ params }: InscricaoLoaderProps) {
  const desafio = await getDesafio((await params).slug);
  if (!desafio) notFound();
  if (!desafio.inscricoesAbertas) {
    return (
      <EmptyState
        title="Inscrições fechadas"
        description={`O ${desafio.nome} não está recebendo inscrições agora.`}
        action={
          <Button asChild>
            <Link href="/">Ver outros desafios</Link>
          </Button>
        }
      />
    );
  }
  return <InscricaoWizard desafio={desafio} />;
}
