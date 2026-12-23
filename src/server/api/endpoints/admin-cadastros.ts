import "server-only";
import {
  inscricaoAdminSchema,
  inscricoesAdminSchema,
  lancamentoAdminSchema,
} from "@/lib/validations/contract/admin-inscricao.schema";
import { arquivoSchema, semConteudoSchema } from "@/lib/validations/contract/common.schema";
import { dashboardSchema } from "@/lib/validations/contract/dashboard.schema";
import { desafioAdminSchema, desafiosAdminSchema } from "@/lib/validations/contract/desafio.schema";
import {
  conferenciasSchema,
  participanteFichaSchema,
  participantesSchema,
} from "@/lib/validations/contract/participante.schema";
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
import { adminRequest } from "../session/admin-session";

const segment = encodeURIComponent;

export const listDesafiosAdmin = () =>
  adminRequest({ path: "/admin/desafios", schema: desafiosAdminSchema });
export const createDesafio = (body: SalvarDesafioRequest) =>
  adminRequest({ method: "POST", path: "/admin/desafios", body, schema: desafioAdminSchema });
export const updateDesafio = (id: string, body: SalvarDesafioRequest) =>
  adminRequest({ method: "PATCH", path: `/admin/desafios/${segment(id)}`, body, schema: desafioAdminSchema });
export const deleteDesafio = (id: string) =>
  adminRequest({ method: "DELETE", path: `/admin/desafios/${segment(id)}`, schema: semConteudoSchema });
export const configureDesafio = (id: string, body: ConfigurarDesafioRequest) =>
  adminRequest({ method: "PUT", path: `/admin/desafios/${segment(id)}/configuracao`, body, schema: desafioAdminSchema });
export const uploadCapa = (body: FormData) =>
  adminRequest({ method: "POST", path: "/admin/capas", body, schema: arquivoSchema });
export const getDashboard = (id: string) =>
  adminRequest({ path: `/admin/desafios/${segment(id)}/dashboard`, schema: dashboardSchema });

export const listInscricoes = (query: FiltroInscricoes) =>
  adminRequest({ path: "/admin/inscricoes", query, schema: inscricoesAdminSchema });
export const updateInscricao = (id: string, body: EditarInscricaoRequest) =>
  adminRequest({ method: "PATCH", path: `/admin/inscricoes/${segment(id)}`, body, schema: inscricaoAdminSchema });
export const changeInscricaoStatus = (id: string, body: MudarStatusInscricaoRequest) =>
  adminRequest({ method: "PATCH", path: `/admin/inscricoes/${segment(id)}/status`, body, schema: inscricaoAdminSchema });
export const deleteInscricao = (id: string) =>
  adminRequest({ method: "DELETE", path: `/admin/inscricoes/${segment(id)}`, schema: semConteudoSchema });
export const createRegistroAdmin = (id: string, body: LancarKmAdminRequest, idempotencyKey: string) =>
  adminRequest({ method: "POST", path: `/admin/inscricoes/${segment(id)}/registros`, body, idempotencyKey, schema: lancamentoAdminSchema });
export const deleteRegistroAdmin = (id: string) =>
  adminRequest({ method: "DELETE", path: `/admin/registros/${segment(id)}`, schema: semConteudoSchema });

export const listParticipantes = (query: FiltroParticipantes) =>
  adminRequest({ path: "/admin/participantes", query, schema: participantesSchema });
export const getParticipante = (id: string) =>
  adminRequest({ path: `/admin/participantes/${segment(id)}`, schema: participanteFichaSchema });
export const updateParticipante = (id: string, body: EditarParticipanteRequest) =>
  adminRequest({ method: "PATCH", path: `/admin/participantes/${segment(id)}`, body, schema: participanteFichaSchema });
export const listConferencias = () =>
  adminRequest({ path: "/admin/conferencias", schema: conferenciasSchema });
export const resolveConferencia = (id: string, body: ResolverConferenciaRequest) =>
  adminRequest({ method: "POST", path: `/admin/conferencias/${segment(id)}/resolucao`, body, schema: conferenciasSchema });
