import { NIVEL_PATROCINIO_LABEL, type NivelPatrocinio } from "@/enums/nivel-patrocinio.enum";
import { cn } from "@/lib/utils/cn";
import type { Patrocinador } from "@/types/patrocinador.interface";
import { SponsorCard } from "./sponsor-card";

interface SponsorGroupProps {
  nivel: NivelPatrocinio;
  patrocinadores: Patrocinador[];
}

export function SponsorGroup({ nivel, patrocinadores }: SponsorGroupProps) {
  if (!patrocinadores.length) return null;
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-muted font-semibold">{NIVEL_PATROCINIO_LABEL[nivel]}</h3>
      <ul className={cn("grid gap-3", nivel === "principal" ? "sm:grid-cols-2" : "grid-cols-2 md:grid-cols-4")}>
        {patrocinadores.map((patrocinador, index) => (
          <SponsorCard key={patrocinador.id} order={index} patrocinador={patrocinador} />
        ))}
      </ul>
    </div>
  );
}
