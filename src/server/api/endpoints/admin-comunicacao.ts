import "server-only";
import type { NotificacaoAutomatica } from "@/enums/notificacao-automatica.enum";
import {
  notificacaoAutomaticaSchema,
  notificacaoSchema,
  notificacoesAutomaticasSchema,
  notificacoesSchema,
  publicosNotificacaoSchema,
} from "@/lib/validations/contract/comunicacao.schema";
import type { EnviarNotificacaoRequest } from "@/types/comunicacao.interface";
import { adminRequest } from "../session/admin-session";

export const listPublicos = (desafioId: string) =>
  adminRequest({ path: `/admin/desafios/${encodeURIComponent(desafioId)}/publicos`, schema: publicosNotificacaoSchema });
export const listNotificacoes = () =>
  adminRequest({ path: "/admin/notificacoes", schema: notificacoesSchema });
export const createNotificacao = (body: EnviarNotificacaoRequest, idempotencyKey: string) =>
  adminRequest({ method: "POST", path: "/admin/notificacoes", body, idempotencyKey, schema: notificacaoSchema });
export const listAutomaticas = () =>
  adminRequest({ path: "/admin/notificacoes/automaticas", schema: notificacoesAutomaticasSchema });
export const updateAutomatica = (tipo: NotificacaoAutomatica, ativa: boolean) =>
  adminRequest({ method: "PATCH", path: `/admin/notificacoes/automaticas/${tipo}`, body: { ativa }, schema: notificacaoAutomaticaSchema });
