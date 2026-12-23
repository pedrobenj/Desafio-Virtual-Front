"use server";

import {
  consultaRequestSchema,
  registrarKmRequestSchema,
  validarCodigoRequestSchema,
} from "@/lib/validations/contract/painel.schema";
import { parseInput, respond } from "@/server/action";
import { ApiError } from "@/server/api/api-error";
import {
  createConsulta,
  createRegistro,
  deleteRegistro,
  getPainel,
  getPainelDetalhe,
  restoreRegistro,
  sendCodigo,
  updateRegistro,
  uploadFoto,
  validateCodigo,
} from "@/server/api/endpoints/painel";
import {
  clearParticipantSession,
  saveParticipantSession,
} from "@/server/api/session/participant-session";
import type { RegistrarKmRequest } from "@/types/painel.interface";

export async function consultarAction(whatsapp: string) {
  return respond(async () => {
    await saveParticipantSession(
      await createConsulta(parseInput(consultaRequestSchema, { whatsapp }).whatsapp),
    );
    // Abre direto no desafio em andamento; sem um, a lista mostra todos.
    const { inscricoes } = await getPainel();
    const current =
      inscricoes.find((item) => item.desafio.status === "em_andamento") ??
      (inscricoes.length === 1 ? inscricoes[0] : undefined);
    return { codigo: current?.codigo ?? null };
  });
}

export async function sendCodigoAction() {
  return respond(sendCodigo);
}

export async function validateCodigoAction(codigo: string) {
  return respond(async () => {
    await saveParticipantSession(
      await validateCodigo(parseInput(validarCodigoRequestSchema, { codigo }).codigo),
    );
    return null;
  });
}

export async function leavePainelAction() {
  return respond(async () => {
    await clearParticipantSession();
    return null;
  });
}

export async function fetchPainelDetalheAction(codigo: string) {
  return respond(() => getPainelDetalhe(codigo));
}

export async function uploadFotoAction(form: FormData) {
  return respond(() => {
    if (!(form.get("arquivo") instanceof File)) {
      throw new ApiError(400, "ARQUIVO_INVALIDO", "Escolha uma foto.");
    }
    return uploadFoto(form);
  });
}

export async function createRegistroAction(codigo: string, input: RegistrarKmRequest, idempotencyKey: string) {
  return respond(() => createRegistro(codigo, parseInput(registrarKmRequestSchema, input), idempotencyKey));
}

export async function updateRegistroAction(id: string, input: RegistrarKmRequest) {
  return respond(() => updateRegistro(id, parseInput(registrarKmRequestSchema, input)));
}

export async function deleteRegistroAction(id: string) {
  return respond(() => deleteRegistro(id));
}

export async function restoreRegistroAction(id: string) {
  return respond(() => restoreRegistro(id));
}
