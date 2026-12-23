import type { z } from "zod";
import type {
  criarPedidoRequestSchema,
  filtroPedidosSchema,
  mudarStatusPedidoRequestSchema,
  pedidoAdminSchema,
  pedidoPublicoSchema,
  pedidosAdminSchema,
  produtoAdminSchema,
  produtoVitrineSchema,
  salvarProdutoRequestSchema,
} from "@/lib/validations/contract/loja.schema";

export type ProdutoVitrine = z.infer<typeof produtoVitrineSchema>;
export type CriarPedidoRequest = z.infer<typeof criarPedidoRequestSchema>;
export type PedidoPublico = z.infer<typeof pedidoPublicoSchema>;
export type ProdutoAdmin = z.infer<typeof produtoAdminSchema>;
export type SalvarProdutoRequest = z.infer<typeof salvarProdutoRequestSchema>;
export type PedidosAdmin = z.infer<typeof pedidosAdminSchema>;
export type FiltroPedidos = z.infer<typeof filtroPedidosSchema>;
export type PedidoAdmin = z.infer<typeof pedidoAdminSchema>;
export type MudarStatusPedidoRequest = z.infer<typeof mudarStatusPedidoRequestSchema>;
