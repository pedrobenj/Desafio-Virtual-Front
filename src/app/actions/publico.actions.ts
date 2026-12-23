"use server";

import { updateTag } from "next/cache";
import { comprarComboRequestSchema } from "@/lib/validations/contract/combo-publico.schema";
import { cepSchema, ufSchema } from "@/lib/validations/contract/common.schema";
import { criarInscricaoRequestSchema } from "@/lib/validations/contract/inscricao.schema";
import { criarPedidoRequestSchema } from "@/lib/validations/contract/loja.schema";
import { filtroClassificacaoSchema } from "@/lib/validations/contract/resultado.schema";
import { parseInput, respond } from "@/server/action";
import {
  buyCombo,
  createInscricao,
  createPedido,
  DESAFIOS_TAG,
  getCompraComboPublica,
  getEnderecoPorCep,
  getInscricaoPublica,
  getPedidoPublico,
  getRankingPublico,
  listMunicipios,
  simulateCompraComboPayment,
  simulateInscricaoPayment,
  simulatePedidoPayment,
} from "@/server/api/endpoints/publico";
import type { ComprarComboRequest } from "@/types/combo-publico.interface";
import type { CriarInscricaoRequest } from "@/types/inscricao.interface";
import type { CriarPedidoRequest } from "@/types/loja.interface";
import type { FiltroClassificacao } from "@/types/ranking.interface";

export async function fetchCepAction(cep: string) {
  return respond(() => getEnderecoPorCep(parseInput(cepSchema, cep)));
}

export async function fetchMunicipiosAction(uf: string) {
  return respond(async () => (await listMunicipios(parseInput(ufSchema, uf))).items);
}

export async function createInscricaoAction(input: CriarInscricaoRequest, idempotencyKey: string) {
  return respond(async () => {
    const inscricao = await createInscricao(parseInput(criarInscricaoRequestSchema, input), idempotencyKey);
    updateTag(DESAFIOS_TAG);
    return inscricao;
  });
}

export async function fetchSituacaoInscricaoAction(codigo: string) {
  return respond(() => getInscricaoPublica(codigo));
}

export async function fetchRankingPublicoAction(slug: string, filtro: FiltroClassificacao) {
  return respond(() => getRankingPublico(slug, parseInput(filtroClassificacaoSchema, filtro)));
}

export async function buyComboAction(id: string, input: ComprarComboRequest, idempotencyKey: string) {
  return respond(async () => {
    const compra = await buyCombo(id, parseInput(comprarComboRequestSchema, input), idempotencyKey);
    // A compra guarda vaga em cada desafio.
    updateTag(DESAFIOS_TAG);
    return compra;
  });
}

export async function fetchSituacaoCompraComboAction(codigo: string) {
  return respond(() => getCompraComboPublica(codigo));
}

export async function createPedidoAction(input: CriarPedidoRequest, idempotencyKey: string) {
  return respond(() => createPedido(parseInput(criarPedidoRequestSchema, input), idempotencyKey));
}

export async function fetchSituacaoPedidoAction(codigo: string) {
  return respond(() => getPedidoPublico(codigo));
}

/** A rota só existe no mock: contra a API real, devolve 404. */
export async function simulateInscricaoPaymentAction(codigo: string) {
  return respond(() => simulateInscricaoPayment(codigo));
}

export async function simulatePedidoPaymentAction(codigo: string) {
  return respond(() => simulatePedidoPayment(codigo));
}

export async function simulateCompraComboPaymentAction(codigo: string) {
  return respond(() => simulateCompraComboPayment(codigo));
}
