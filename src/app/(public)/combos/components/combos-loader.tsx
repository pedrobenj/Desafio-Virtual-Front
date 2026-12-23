import Link from "next/link";
import { ComboCard } from "@/components/participant/combo-card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { listCombos } from "@/server/api/endpoints/publico";

export async function CombosLoader() {
  const { items } = await listCombos();
  if (!items.length) {
    return (
      <EmptyState
        title="Nenhum combo agora"
        description="Você ainda pode se inscrever em cada desafio separado."
        action={
          <Button asChild>
            <Link href="/">Ver desafios</Link>
          </Button>
        }
      />
    );
  }
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {items.map((combo, index) => (
        <ComboCard key={combo.id} order={index} combo={combo} />
      ))}
    </ul>
  );
}
