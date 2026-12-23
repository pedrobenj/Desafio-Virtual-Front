import type { z } from "zod";
import type {
  editarPremioRequestSchema,
  entregaSchema,
  entregasSchema,
  filtroEntregasSchema,
  mudarStatusEntregaRequestSchema,
  premiacaoSchema,
  publicarPremiacaoRequestSchema,
  sorteioSchema,
  sorteiosSchema,
} from "@/lib/validations/contract/resultado.schema";

export type Premiacao = z.infer<typeof premiacaoSchema>;
export type Colocado = Premiacao["colocados"][number];
export type EditarPremioRequest = z.infer<typeof editarPremioRequestSchema>;
export type PublicarPremiacaoRequest = z.infer<typeof publicarPremiacaoRequestSchema>;
export type Sorteio = z.infer<typeof sorteioSchema>;
export type Sorteios = z.infer<typeof sorteiosSchema>;
export type Entrega = z.infer<typeof entregaSchema>;
export type Entregas = z.infer<typeof entregasSchema>;
export type FiltroEntregas = z.infer<typeof filtroEntregasSchema>;
export type MudarStatusEntregaRequest = z.infer<typeof mudarStatusEntregaRequestSchema>;
