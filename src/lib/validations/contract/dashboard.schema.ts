import { z } from "zod";
import { diaSchema, metrosPositivosSchema, metrosSchema, percentualSchema } from "./common.schema";

export const dashboardSchema = z.object({
  desafio: z.object({ id: z.string(), nome: z.string() }),
  distanciaMetros: metrosSchema,
  metaTotalMetros: metrosSchema,
  percentualTotal: percentualSchema,
  inscricoes: z.number().int(),
  pagas: z.number().int(),
  concluidas: z.number().int(),
  percentualMedio: percentualSchema,
  kmPorDia: z.array(z.object({ data: diaSchema, distanciaMetros: metrosSchema })),
  participantesPorMeta: z.array(
    z.object({ metaMetros: metrosPositivosSchema, quantidade: z.number().int() }),
  ),
});
