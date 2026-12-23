import type { z } from "zod";
import type {
  capaSchema,
  configurarDesafioRequestSchema,
  desafioAdminSchema,
  desafioDetalheSchema,
  desafioResumoSchema,
  salvarDesafioRequestSchema,
} from "@/lib/validations/contract/desafio.schema";

export type Capa = z.infer<typeof capaSchema>;
export type DesafioResumo = z.infer<typeof desafioResumoSchema>;
export type DesafioDetalhe = z.infer<typeof desafioDetalheSchema>;
export type DesafioAdmin = z.infer<typeof desafioAdminSchema>;
export type SalvarDesafioRequest = z.infer<typeof salvarDesafioRequestSchema>;
export type ConfigurarDesafioRequest = z.infer<typeof configurarDesafioRequestSchema>;
