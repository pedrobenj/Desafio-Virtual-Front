"use server";

import { updateTag } from "next/cache";
import {
  editarInscricaoRequestSchema,
  filtroInscricoesSchema,
  lancarKmAdminRequestSchema,
  mudarStatusInscricaoRequestSchema,
} from "@/lib/validations/contract/admin-inscricao.schema";
import {
  configurarDesafioRequestSchema,
  salvarDesafioRequestSchema,
} from "@/lib/validations/contract/desafio.schema";
import {
  editarParticipanteRequestSchema,
  filtroParticipantesSchema,
  resolverConferenciaRequestSchema,
} from "@/lib/validations/contract/participante.schema";
import { parseInput, respondAsAdmin } from "@/server/action";
import { ApiError } from "@/server/api/api-error";
import * as api from "@/server/api/endpoints/admin-cadastros";
import { DESAFIOS_TAG } from "@/server/api/endpoints/publico";
import type {
  EditarInscricaoRequest,
  FiltroInscricoes,
  LancarKmAdminRequest,
  MudarStatusInscricaoRequest,
} from "@/types/admin-inscricao.interface";
import type { ConfigurarDesafioRequest, SalvarDesafioRequest } from "@/types/desafio.interface";
import type {
  EditarParticipanteRequest,
  FiltroParticipantes,
  ResolverConferenciaRequest,
} from "@/types/participante.interface";

export async function fetchDesafiosAction() {
  return respondAsAdmin(async () => (await api.listDesafiosAdmin()).items);
}

export async function saveDesafioAction(id: string | null, input: SalvarDesafioRequest) {
  return respondAsAdmin(async () => {
    const body = parseInput(salvarDesafioRequestSchema, input);
    const desafio = id ? await api.updateDesafio(id, body) : await api.createDesafio(body);
    updateTag(DESAFIOS_TAG);
    return desafio;
  });
}

export async function deleteDesafioAction(id: string) {
  return respondAsAdmin(async () => {
    await api.deleteDesafio(id);
    updateTag(DESAFIOS_TAG);
    return null;
  });
}

export async function configureDesafioAction(id: string, input: ConfigurarDesafioRequest) {
  return respondAsAdmin(async () => {
    const desafio = await api.configureDesafio(id, parseInput(configurarDesafioRequestSchema, input));
    updateTag(DESAFIOS_TAG);
    return desafio;
  });
}

export async function uploadCapaAction(form: FormData) {
  return respondAsAdmin(() => {
    if (!(form.get("arquivo") instanceof File)) {
      throw new ApiError(400, "ARQUIVO_INVALIDO", "Escolha uma imagem.");
    }
    return api.uploadCapa(form);
  });
}

export async function fetchDashboardAction(desafioId: string) {
  return respondAsAdmin(() => api.getDashboard(desafioId));
}

export async function fetchInscricoesAction(filtro: FiltroInscricoes) {
  return respondAsAdmin(() => api.listInscricoes(parseInput(filtroInscricoesSchema, filtro)));
}

export async function updateInscricaoAction(id: string, input: EditarInscricaoRequest) {
  return respondAsAdmin(async () => {
    const inscricao = await api.updateInscricao(id, parseInput(editarInscricaoRequestSchema, input));
    updateTag(DESAFIOS_TAG);
    return inscricao;
  });
}

export async function changeInscricaoStatusAction(id: string, input: MudarStatusInscricaoRequest) {
  return respondAsAdmin(async () => {
    const inscricao = await api.changeInscricaoStatus(id, parseInput(mudarStatusInscricaoRequestSchema, input));
    updateTag(DESAFIOS_TAG);
    return inscricao;
  });
}

export async function deleteInscricaoAction(id: string) {
  return respondAsAdmin(async () => {
    await api.deleteInscricao(id);
    updateTag(DESAFIOS_TAG);
    return null;
  });
}

export async function createRegistroAdminAction(id: string, input: LancarKmAdminRequest, idempotencyKey: string) {
  return respondAsAdmin(() =>
    api.createRegistroAdmin(id, parseInput(lancarKmAdminRequestSchema, input), idempotencyKey),
  );
}

export async function deleteRegistroAdminAction(id: string) {
  return respondAsAdmin(() => api.deleteRegistroAdmin(id));
}

export async function fetchParticipantesAction(filtro: FiltroParticipantes) {
  return respondAsAdmin(() => api.listParticipantes(parseInput(filtroParticipantesSchema, filtro)));
}

export async function fetchParticipanteAction(id: string) {
  return respondAsAdmin(() => api.getParticipante(id));
}

export async function updateParticipanteAction(id: string, input: EditarParticipanteRequest) {
  return respondAsAdmin(() => api.updateParticipante(id, parseInput(editarParticipanteRequestSchema, input)));
}

export async function fetchConferenciasAction() {
  return respondAsAdmin(api.listConferencias);
}

export async function resolveConferenciaAction(id: string, input: ResolverConferenciaRequest) {
  return respondAsAdmin(() => api.resolveConferencia(id, parseInput(resolverConferenciaRequestSchema, input)));
}
