"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import {
  filtroPedidosSchema,
  mudarStatusPedidoRequestSchema,
  mudarStatusPedidosRequestSchema,
  salvarProdutoRequestSchema,
} from "@/lib/validations/contract/loja.schema";
import {
  editarMedalhaRequestSchema,
  filtroComprasComboSchema,
  mudarStatusCompraRequestSchema,
  salvarComboRequestSchema,
} from "@/lib/validations/contract/venda.schema";
import type { PedidoStatus } from "@/enums/pedido-status.enum";
import { parseInput, respondAsAdmin } from "@/server/action";
import * as api from "@/server/api/endpoints/admin-vendas";
import { COMBOS_TAG } from "@/server/api/endpoints/publico";
import type { MudarStatusLote } from "@/types/lote.interface";
import type { FiltroPedidos, MudarStatusPedidoRequest, SalvarProdutoRequest } from "@/types/loja.interface";
import type {
  EditarMedalhaRequest,
  FiltroComprasCombo,
  MudarStatusCompraRequest,
  SalvarComboRequest,
} from "@/types/venda.interface";

export async function fetchMedalhasAction() {
  return respondAsAdmin(api.listMedalhas);
}

export async function updateMedalhaAction(desafioId: string, input: EditarMedalhaRequest) {
  return respondAsAdmin(() => api.updateMedalha(desafioId, parseInput(editarMedalhaRequestSchema, input)));
}

export async function fetchCombosAction() {
  return respondAsAdmin(async () => (await api.listCombos()).items);
}

export async function saveComboAction(id: string | null, input: SalvarComboRequest) {
  return respondAsAdmin(async () => {
    const body = parseInput(salvarComboRequestSchema, input);
    const combo = id ? await api.updateCombo(id, body) : await api.createCombo(body);
    updateTag(COMBOS_TAG);
    return combo;
  });
}

export async function deleteComboAction(id: string) {
  return respondAsAdmin(async () => {
    await api.deleteCombo(id);
    updateTag(COMBOS_TAG);
    return null;
  });
}

export async function fetchComprasComboAction(filtro: FiltroComprasCombo) {
  return respondAsAdmin(() => api.listComprasCombo(parseInput(filtroComprasComboSchema, filtro)));
}

export async function changeCompraComboStatusAction(id: string, input: MudarStatusCompraRequest) {
  return respondAsAdmin(() => api.changeCompraComboStatus(id, parseInput(mudarStatusCompraRequestSchema, input)));
}

export async function fetchFaturamentoAction(mes: string | null) {
  return respondAsAdmin(() =>
    api.getFaturamento(parseInput(z.string().regex(/^\d{4}-\d{2}$/, "Mês inválido.").nullable(), mes)),
  );
}

export async function fetchProdutosAction() {
  return respondAsAdmin(async () => (await api.listProdutos()).items);
}

export async function saveProdutoAction(id: string | null, input: SalvarProdutoRequest) {
  return respondAsAdmin(() => {
    const body = parseInput(salvarProdutoRequestSchema, input);
    return id ? api.updateProduto(id, body) : api.createProduto(body);
  });
}

export async function fetchPedidosAction(filtro: FiltroPedidos) {
  return respondAsAdmin(() => api.listPedidos(parseInput(filtroPedidosSchema, filtro)));
}

export async function changePedidoStatusAction(id: string, input: MudarStatusPedidoRequest) {
  return respondAsAdmin(() => api.changePedidoStatus(id, parseInput(mudarStatusPedidoRequestSchema, input)));
}

export async function changePedidosStatusAction(input: MudarStatusLote<PedidoStatus>) {
  return respondAsAdmin(() => api.changePedidosStatus(parseInput(mudarStatusPedidosRequestSchema, input)));
}
