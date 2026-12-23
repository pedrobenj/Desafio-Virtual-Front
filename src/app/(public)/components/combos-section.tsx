import Link from "next/link";
import { ComboCard } from "@/components/participant/combo-card";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";
import { listCombos } from "@/server/api/endpoints/publico";

const LIMIT = 2;

/** Complemento da página inicial: sem combos, ou se a busca falhar, a seção não aparece. */
async function load() {
  try {
    return (await listCombos()).items;
  } catch {
    return [];
  }
}

export async function CombosSection() {
  const combos = await load();
  if (!combos.length) return null;
  return (
    <section aria-labelledby="combos" className="flex flex-col gap-4">
      <div>
        <SectionTitle id="combos" className="text-[28px]">
          Combos
        </SectionTitle>
        <p className="text-muted text-[17px]">Vários desafios em uma inscrição só, pagando menos.</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {combos.slice(0, LIMIT).map((combo, index) => (
          <ComboCard key={combo.id} order={index} combo={combo} />
        ))}
      </ul>
      {combos.length > LIMIT && (
        <Button asChild variant="outline">
          <Link href="/combos">Ver todos os combos</Link>
        </Button>
      )}
    </section>
  );
}
