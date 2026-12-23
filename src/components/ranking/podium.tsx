import type { RankingItem } from "@/types/ranking.interface";
import { PodiumStep } from "./podium-step";

interface PodiumProps {
  items: RankingItem[];
}

export function Podium({ items }: PodiumProps) {
  // Segundo, primeiro, terceiro: a ordem de um pódio de verdade.
  const steps = [items[1], items[0], items[2]].filter((item) => item !== undefined);
  return (
    <section aria-label="Pódio" className="bg-brand rounded-card grid grid-cols-3 items-end gap-2 px-3 pt-5 text-white">
      {steps.map((item) => (
        <PodiumStep key={item.posicao} item={item} />
      ))}
    </section>
  );
}
