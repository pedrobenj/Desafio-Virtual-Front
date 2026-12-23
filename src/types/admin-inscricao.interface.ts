import type { z } from "zod";
import type {
  editarInscricaoRequestSchema,
  filtroInscricoesSchema,
  inscricaoAdminSchema,
  inscricoesAdminSchema,
  lancamentoAdminSchema,
  lancarKmAdminRequestSchema,
  mudarStatusInscricaoRequestSchema,
} from "@/lib/validations/contract/admin-inscricao.schema";

export type InscricaoAdmin = z.infer<typeof inscricaoAdminSchema>;
export type InscricoesAdmin = z.infer<typeof inscricoesAdminSchema>;
export type FiltroInscricoes = z.infer<typeof filtroInscricoesSchema>;
export type EditarInscricaoRequest = z.infer<typeof editarInscricaoRequestSchema>;
export type MudarStatusInscricaoRequest = z.infer<typeof mudarStatusInscricaoRequestSchema>;
export type LancarKmAdminRequest = z.infer<typeof lancarKmAdminRequestSchema>;
export type LancamentoAdmin = z.infer<typeof lancamentoAdminSchema>;
