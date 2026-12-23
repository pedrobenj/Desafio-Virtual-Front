import type { z } from "zod";
import type {
  cobrancaSchema,
  criarInscricaoRequestSchema,
  inscricaoPublicaSchema,
} from "@/lib/validations/contract/inscricao.schema";

export type CriarInscricaoRequest = z.infer<typeof criarInscricaoRequestSchema>;
export type InscricaoPublica = z.infer<typeof inscricaoPublicaSchema>;
export type Cobranca = z.infer<typeof cobrancaSchema>;
