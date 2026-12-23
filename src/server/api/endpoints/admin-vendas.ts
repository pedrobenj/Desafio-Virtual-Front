import "server-only";
import { loteSchema } from "@/lib/validations/contract/lote.schema";
import { semConteudoSchema } from "@/lib/validations/contract/common.schema";
import {
  pedidoAdminSchema,
  pedidosAdminSchema,
  produtoAdminSchema,
  produtosAdminSchema,
} from "@/lib/validations/contract/loja.schema";
import {
  comboSchema,
  combosSchema,
  compraComboSchema,
  comprasComboSchema,
  faturamentoSchema,
  medalhaSchema,
  medalhasSchema,
} from "@/lib/validations/contract/venda.schema";
import type { PedidoStatus } from "@/enums/pedido-status.enum";
import type { MudarStatusLote } from "@/types/lote.interface";
import type { FiltroPedidos, MudarStatusPedidoRequest, SalvarProdutoRequest } from "@/types/loja.interface";
import type {
  EditarMedalhaRequest,
  FiltroComprasCombo,
  MudarStatusCompraRequest,
  SalvarComboRequest,
} from "@/types/venda.interface";
import { adminRequest } from "../session/admin-session";

const segment = encodeURIComponent;

export const listMedalhas = () => adminRequest({ path: "/admin/medalhas", schema: medalhasSchema });
export const updateMedalha = (desafioId: string, body: EditarMedalhaRequest) =>
  adminRequest({ method: "PATCH", path: `/admin/medalhas/${segment(desafioId)}`, body, schema: medalhaSchema });

export const listCombos = () => adminRequest({ path: "/admin/combos", schema: combosSchema });
export const createCombo = (body: SalvarComboRequest) =>
  adminRequest({ method: "POST", path: "/admin/combos", body, schema: comboSchema });
export const updateCombo = (id: string, body: SalvarComboRequest) =>
  adminRequest({ method: "PUT", path: `/admin/combos/${segment(id)}`, body, schema: comboSchema });
export const deleteCombo = (id: string) =>
  adminRequest({ method: "DELETE", path: `/admin/combos/${segment(id)}`, schema: semConteudoSchema });

export const listComprasCombo = (query: FiltroComprasCombo) =>
  adminRequest({ path: "/admin/compras-combos", query, schema: comprasComboSchema });
export const changeCompraComboStatus = (id: string, body: MudarStatusCompraRequest) =>
  adminRequest({ method: "PATCH", path: `/admin/compras-combos/${segment(id)}/status`, body, schema: compraComboSchema });

export const getFaturamento = (mes: string | null) =>
  adminRequest({ path: "/admin/faturamento", query: { mes }, schema: faturamentoSchema });

export const listProdutos = () => adminRequest({ path: "/admin/produtos", schema: produtosAdminSchema });
export const createProduto = (body: SalvarProdutoRequest) =>
  adminRequest({ method: "POST", path: "/admin/produtos", body, schema: produtoAdminSchema });
export const updateProduto = (id: string, body: SalvarProdutoRequest) =>
  adminRequest({ method: "PUT", path: `/admin/produtos/${segment(id)}`, body, schema: produtoAdminSchema });
export const listPedidos = (query: FiltroPedidos) =>
  adminRequest({ path: "/admin/pedidos", query, schema: pedidosAdminSchema });
export const changePedidoStatus = (id: string, body: MudarStatusPedidoRequest) =>
  adminRequest({ method: "PATCH", path: `/admin/pedidos/${segment(id)}/status`, body, schema: pedidoAdminSchema });
export const changePedidosStatus = (body: MudarStatusLote<PedidoStatus>) =>
  adminRequest({ method: "PATCH", path: "/admin/pedidos/status", body, schema: loteSchema });
