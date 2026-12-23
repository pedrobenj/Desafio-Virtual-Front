"use server";

import {
  editarPremioRequestSchema,
  filtroClassificacaoSchema,
  filtroEntregasSchema,
  mudarStatusEntregaRequestSchema,
  mudarStatusEntregasRequestSchema,
  publicarPremiacaoRequestSchema,
} from "@/lib/validations/contract/resultado.schema";
import type { EntregaStatus } from "@/enums/entrega-status.enum";
import type { MudarStatusLote } from "@/types/lote.interface";
import { parseInput, respondAsAdmin } from "@/server/action";
import * as api from "@/server/api/endpoints/admin-resultados";
import type { FiltroClassificacao } from "@/types/ranking.interface";
import type {
  EditarPremioRequest,
  FiltroEntregas,
  MudarStatusEntregaRequest,
  PublicarPremiacaoRequest,
} from "@/types/resultado.interface";

export async function fetchRankingAction(desafioId: string, filtro: FiltroClassificacao) {
  return respondAsAdmin(() => api.getRankingAdmin(desafioId, parseInput(filtroClassificacaoSchema, filtro)));
}

export async function fetchPremiacaoAction(desafioId: string, filtro: FiltroClassificacao) {
  return respondAsAdmin(() => api.getPremiacao(desafioId, parseInput(filtroClassificacaoSchema, filtro)));
}

export async function updatePremioAction(desafioId: string, posicao: number, input: EditarPremioRequest) {
  return respondAsAdmin(() => api.updatePremio(desafioId, posicao, parseInput(editarPremioRequestSchema, input)));
}

export async function publishPremiacaoAction(desafioId: string, input: PublicarPremiacaoRequest) {
  return respondAsAdmin(() => api.publishPremiacao(desafioId, parseInput(publicarPremiacaoRequestSchema, input)));
}

export async function fetchSorteiosAction(desafioId: string) {
  return respondAsAdmin(() => api.listSorteios(desafioId));
}

export async function createSorteioAction(desafioId: string, idempotencyKey: string) {
  return respondAsAdmin(() => api.createSorteio(desafioId, idempotencyKey));
}

export async function fetchEntregasAction(filtro: FiltroEntregas) {
  return respondAsAdmin(() => api.listEntregas(parseInput(filtroEntregasSchema, filtro)));
}

export async function changeEntregaStatusAction(inscricaoId: string, input: MudarStatusEntregaRequest) {
  return respondAsAdmin(() => api.changeEntregaStatus(inscricaoId, parseInput(mudarStatusEntregaRequestSchema, input)));
}

export async function changeEntregasStatusAction(input: MudarStatusLote<EntregaStatus>) {
  return respondAsAdmin(() => api.changeEntregasStatus(parseInput(mudarStatusEntregasRequestSchema, input)));
}
