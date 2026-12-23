import { cn } from "@/lib/utils/cn";
import type { Capa } from "@/types/desafio.interface";
import { ChallengeArt } from "./challenge-art";

interface ChallengeCoverProps {
  capa: Capa;
  className?: string;
}

export function ChallengeCover({ capa, className }: ChallengeCoverProps) {
  if (capa.url) {
    return (
      // A capa vem do armazenamento da API, com link temporário: o otimizador do Next não se aplica.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={capa.url} alt="" loading="lazy" className={cn("block h-full w-full object-cover", className)} />
    );
  }
  return <ChallengeArt ilustracao={capa.ilustracao} className={cn("block h-full w-full", className)} />;
}
