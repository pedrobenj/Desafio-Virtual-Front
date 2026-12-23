import { z } from "zod";
import { PENDENCIA_TIPO } from "@/enums/pendencia-tipo.enum";
import { centavosSchema, listaSchema } from "./common.schema";

export const pendenciaSchema = z.object({
  tipo: z.enum(PENDENCIA_TIPO),
  quantidade: z.number().int().nonnegative(),
  /** Quanto falta receber. Só nas pendências de pagamento. */
  valorCentavos: centavosSchema.nullable(),
});
export const pendenciasSchema = listaSchema(pendenciaSchema);
