"use server";

import { z } from "zod";
import { NOTIFICACAO_AUTOMATICA, type NotificacaoAutomatica } from "@/enums/notificacao-automatica.enum";
import { enviarNotificacaoRequestSchema } from "@/lib/validations/contract/comunicacao.schema";
import { parseInput, respondAsAdmin } from "@/server/action";
import * as api from "@/server/api/endpoints/admin-comunicacao";
import type { EnviarNotificacaoRequest } from "@/types/comunicacao.interface";

export async function fetchPublicosAction(desafioId: string) {
  return respondAsAdmin(async () => (await api.listPublicos(desafioId)).items);
}

export async function fetchNotificacoesAction() {
  return respondAsAdmin(async () => (await api.listNotificacoes()).items);
}

export async function sendNotificacaoAction(input: EnviarNotificacaoRequest, idempotencyKey: string) {
  return respondAsAdmin(() => api.createNotificacao(parseInput(enviarNotificacaoRequestSchema, input), idempotencyKey));
}

export async function fetchAutomaticasAction() {
  return respondAsAdmin(async () => (await api.listAutomaticas()).items);
}

export async function updateAutomaticaAction(tipo: NotificacaoAutomatica, ativa: boolean) {
  return respondAsAdmin(() =>
    api.updateAutomatica(parseInput(z.enum(NOTIFICACAO_AUTOMATICA), tipo), parseInput(z.boolean(), ativa)),
  );
}
