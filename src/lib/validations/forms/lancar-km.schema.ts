import { z } from "zod";
import { createRunFormSchema, type RunLimits } from "./registro-km.schema";

export function createLancarKmSchema(limits: RunLimits) {
  return createRunFormSchema(limits).extend({
    motivo: z.string().trim().min(3, "Informe o motivo do lançamento.").max(200),
  });
}
export type LancarKmFormValues = z.infer<ReturnType<typeof createLancarKmSchema>>;
