import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { listCombos } from "@/server/api/endpoints/publico";
import { ComboWizard } from "./combo-wizard";

interface ComboInscricaoLoaderProps {
  params: Promise<{ id: string }>;
}

export async function ComboInscricaoLoader({ params }: ComboInscricaoLoaderProps) {
  const { id } = await params;
  const combo = (await listCombos()).items.find((item) => item.id === id);
  if (!combo) {
    return (
      <EmptyState
        title="Combo indisponível"
        description="Ele saiu de venda ou um dos desafios fechou as inscrições."
        action={
          <Button asChild>
            <Link href="/combos">Ver outros combos</Link>
          </Button>
        }
      />
    );
  }
  return <ComboWizard combo={combo} />;
}
