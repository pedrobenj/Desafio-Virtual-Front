import "server-only";
import { arquivoSchema } from "@/lib/validations/contract/common.schema";
import {
  envioCodigoSchema,
  painelDetalheSchema,
  painelSchema,
  registroResultadoSchema,
  sessaoParticipanteSchema,
} from "@/lib/validations/contract/painel.schema";
import type { RegistrarKmRequest } from "@/types/painel.interface";
import { apiRequest } from "../api-client";
import { participantRequest } from "../session/participant-session";

const segment = encodeURIComponent;

export const createConsulta = (whatsapp: string) =>
  apiRequest({ method: "POST", path: "/consultas", body: { whatsapp }, schema: sessaoParticipanteSchema });

export const sendCodigo = () =>
  participantRequest({ method: "POST", path: "/consultas/codigos", schema: envioCodigoSchema });

export const validateCodigo = (codigo: string) =>
  participantRequest({ method: "POST", path: "/consultas/codigos/validacao", body: { codigo }, schema: sessaoParticipanteSchema });

export const getPainel = () => participantRequest({ path: "/painel", schema: painelSchema });

export const getPainelDetalhe = (codigo: string) =>
  participantRequest({ path: `/painel/inscricoes/${segment(codigo)}`, schema: painelDetalheSchema });

export const uploadFoto = (body: FormData) =>
  participantRequest({ method: "POST", path: "/painel/fotos", body, schema: arquivoSchema });

export const createRegistro = (codigo: string, body: RegistrarKmRequest, idempotencyKey: string) =>
  participantRequest({ method: "POST", path: `/painel/inscricoes/${segment(codigo)}/registros`, body, idempotencyKey, schema: registroResultadoSchema });

export const updateRegistro = (id: string, body: RegistrarKmRequest) =>
  participantRequest({ method: "PATCH", path: `/painel/registros/${segment(id)}`, body, schema: registroResultadoSchema });

export const deleteRegistro = (id: string) =>
  participantRequest({ method: "DELETE", path: `/painel/registros/${segment(id)}`, schema: registroResultadoSchema });

export const restoreRegistro = (id: string) =>
  participantRequest({ method: "POST", path: `/painel/registros/${segment(id)}/restauracao`, schema: registroResultadoSchema });
