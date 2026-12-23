import type { z } from "zod";
import type {
  comboDesafioSchema,
  comboPublicoSchema,
  compraComboPublicaSchema,
  comprarComboRequestSchema,
} from "@/lib/validations/contract/combo-publico.schema";

export type ComboDesafio = z.infer<typeof comboDesafioSchema>;
export type ComboPublico = z.infer<typeof comboPublicoSchema>;
export type ComprarComboRequest = z.infer<typeof comprarComboRequestSchema>;
export type CompraComboPublica = z.infer<typeof compraComboPublicaSchema>;
