"use server";

import { updateTag } from "next/cache";
import {
  moverPatrocinadorRequestSchema,
  salvarPatrocinadorRequestSchema,
} from "@/lib/validations/contract/patrocinador.schema";
import { parseInput, respondAsAdmin } from "@/server/action";
import { ApiError } from "@/server/api/api-error";
import * as api from "@/server/api/endpoints/admin-patrocinadores";
import { PATROCINADORES_TAG } from "@/server/api/endpoints/publico";
import type { MoverPatrocinadorRequest, SalvarPatrocinadorRequest } from "@/types/patrocinador.interface";

export async function fetchPatrocinadoresAction() {
  return respondAsAdmin(async () => (await api.listPatrocinadoresAdmin()).items);
}

export async function savePatrocinadorAction(id: string | null, input: SalvarPatrocinadorRequest) {
  return respondAsAdmin(async () => {
    const body = parseInput(salvarPatrocinadorRequestSchema, input);
    const patrocinador = id ? await api.updatePatrocinador(id, body) : await api.createPatrocinador(body);
    updateTag(PATROCINADORES_TAG);
    return patrocinador;
  });
}

export async function movePatrocinadorAction(id: string, input: MoverPatrocinadorRequest) {
  return respondAsAdmin(async () => {
    const lista = await api.movePatrocinador(id, parseInput(moverPatrocinadorRequestSchema, input));
    updateTag(PATROCINADORES_TAG);
    return lista.items;
  });
}

export async function deletePatrocinadorAction(id: string) {
  return respondAsAdmin(async () => {
    await api.deletePatrocinador(id);
    updateTag(PATROCINADORES_TAG);
    return null;
  });
}

export async function uploadLogoAction(form: FormData) {
  return respondAsAdmin(() => {
    if (!(form.get("arquivo") instanceof File)) throw new ApiError(400, "ARQUIVO_INVALIDO", "Escolha uma imagem.");
    return api.uploadLogo(form);
  });
}
