import type { z } from "zod";
import type {
  entregaResumoSchema,
  marcoPercentualSchema,
  painelDetalheSchema,
  painelSchema,
  progressoSchema,
  registrarKmRequestSchema,
  registroKmSchema,
  registroResultadoSchema,
} from "@/lib/validations/contract/painel.schema";

export type Painel = z.infer<typeof painelSchema>;
export type PainelInscricao = Painel["inscricoes"][number];
export type PainelDetalhe = z.infer<typeof painelDetalheSchema>;
export type Progresso = z.infer<typeof progressoSchema>;
export type RegistroKm = z.infer<typeof registroKmSchema>;
export type RegistrarKmRequest = z.infer<typeof registrarKmRequestSchema>;
export type RegistroResultado = z.infer<typeof registroResultadoSchema>;
export type MarcoPercentual = z.infer<typeof marcoPercentualSchema>;
export type EntregaResumo = z.infer<typeof entregaResumoSchema>;
