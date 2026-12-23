import type { z } from "zod";
import type {
  comboSchema,
  compraComboSchema,
  editarMedalhaRequestSchema,
  faturamentoSchema,
  filtroComprasComboSchema,
  medalhaSchema,
  mudarStatusCompraRequestSchema,
  salvarComboRequestSchema,
} from "@/lib/validations/contract/venda.schema";

export type Medalha = z.infer<typeof medalhaSchema>;
export type EditarMedalhaRequest = z.infer<typeof editarMedalhaRequestSchema>;
export type Combo = z.infer<typeof comboSchema>;
export type SalvarComboRequest = z.infer<typeof salvarComboRequestSchema>;
export type CompraCombo = z.infer<typeof compraComboSchema>;
export type FiltroComprasCombo = z.infer<typeof filtroComprasComboSchema>;
export type MudarStatusCompraRequest = z.infer<typeof mudarStatusCompraRequestSchema>;
export type Faturamento = z.infer<typeof faturamentoSchema>;
