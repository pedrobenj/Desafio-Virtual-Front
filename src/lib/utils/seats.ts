import type { DesafioResumo } from "@/types/desafio.interface";
import { pluralize } from "./format";

type Seats = Pick<DesafioResumo, "vagasTotais" | "vagasRestantes" | "inscricoesAbertas">;

export function seatsLabel({ vagasRestantes, inscricoesAbertas }: Seats): string {
  if (vagasRestantes === 0) return "Vagas esgotadas";
  if (!inscricoesAbertas) return "Inscrições fechadas";
  if (vagasRestantes === null) return "Vagas ilimitadas";
  return pluralize(vagasRestantes, "vaga restante", "vagas restantes");
}

/** Quanto das vagas já foi ocupado, de 0 a 100. */
export function seatsPercent({ vagasTotais, vagasRestantes }: Seats): number {
  if (!vagasTotais || vagasRestantes === null) return 0;
  return ((vagasTotais - vagasRestantes) / vagasTotais) * 100;
}
