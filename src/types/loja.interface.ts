import type { z } from "zod";
import type {
  criarPedidoRequestSchema,
  mudarStatusPedidoRequestSchema,
  pedidoAdminSchema,
  pedidoPublicoSchema,
  produtoAdminSchema,
  produtoVitrineSchema,
  salvarProdutoRequestSchema,
} from "@/lib/validations/contract/loja.schema";

export type ProdutoVitrine = z.infer<typeof produtoVitrineSchema>;
export type CriarPedidoRequest = z.infer<typeof criarPedidoRequestSchema>;
export type PedidoPublico = z.infer<typeof pedidoPublicoSchema>;
export type ProdutoAdmin = z.infer<typeof produtoAdminSchema>;
export type SalvarProdutoRequest = z.infer<typeof salvarProdutoRequestSchema>;
export type PedidoAdmin = z.infer<typeof pedidoAdminSchema>;
export type MudarStatusPedidoRequest = z.infer<typeof mudarStatusPedidoRequestSchema>;
