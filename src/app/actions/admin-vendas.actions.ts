"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { COMPRA_COMBO_STATUS, type CompraComboStatus } from "@/enums/compra-combo-status.enum";
import { PEDIDO_STATUS, type PedidoStatus } from "@/enums/pedido-status.enum";
import {
  mudarStatusPedidoRequestSchema,
  salvarProdutoRequestSchema,
} from "@/lib/validations/contract/loja.schema";
import {
  editarMedalhaRequestSchema,
  mudarStatusCompraRequestSchema,
  salvarComboRequestSchema,
} from "@/lib/validations/contract/venda.schema";
import { parseInput, respondAsAdmin } from "@/server/action";
import * as api from "@/server/api/endpoints/admin-vendas";
import { COMBOS_TAG } from "@/server/api/endpoints/publico";
import type { MudarStatusPedidoRequest, SalvarProdutoRequest } from "@/types/loja.interface";
import type {
  EditarMedalhaRequest,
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

export async function fetchComprasComboAction(status: CompraComboStatus | null) {
  return respondAsAdmin(() => api.listComprasCombo(parseInput(z.enum(COMPRA_COMBO_STATUS).nullable(), status)));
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

export async function fetchPedidosAction(status: PedidoStatus | null) {
  return respondAsAdmin(async () => (await api.listPedidos(parseInput(z.enum(PEDIDO_STATUS).nullable(), status))).items);
}

export async function changePedidoStatusAction(id: string, input: MudarStatusPedidoRequest) {
  return respondAsAdmin(() => api.changePedidoStatus(id, parseInput(mudarStatusPedidoRequestSchema, input)));
}
