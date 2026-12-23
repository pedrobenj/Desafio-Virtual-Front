import { z } from "zod";
import { formatDay, formatKm } from "@/lib/utils/format";
import { parseKmToMeters } from "@/lib/utils/parse";

export interface RunLimits {
  dataMinima: string;
  dataMaxima: string;
  maximoPorRegistroMetros?: number | null;
}

/** Os limites vêm da API; aqui só antecipam o aviso. A API confere de novo. */
export function createRunFormSchema({ dataMinima, dataMaxima, maximoPorRegistroMetros }: RunLimits) {
  return z.object({
    km: z
      .string()
      .refine((value) => parseKmToMeters(value) !== null, "Informe quantos quilômetros foram feitos.")
      .refine((value) => {
        const meters = parseKmToMeters(value);
        return meters === null || meters <= (maximoPorRegistroMetros ?? 1_000_000);
      }, `O máximo por lançamento é ${formatKm(maximoPorRegistroMetros ?? 1_000_000)}.`),
    data: z
      .string()
      .refine(
        (value) => value >= dataMinima && value <= dataMaxima,
        `Use uma data entre ${formatDay(dataMinima)} e ${formatDay(dataMaxima)}.`,
      ),
    observacao: z.string().max(200, "Use até 200 letras."),
  });
}

export type RunFormValues = z.infer<ReturnType<typeof createRunFormSchema>>;
export const QUICK_KM = ["3", "5", "10", "21"] as const;
