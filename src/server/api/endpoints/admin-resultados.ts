import "server-only";
import type { EntregaStatus } from "@/enums/entrega-status.enum";
import { loteSchema } from "@/lib/validations/contract/lote.schema";
import type { MudarStatusLote } from "@/types/lote.interface";
import { rankingSchema } from "@/lib/validations/contract/ranking.schema";
import {
  entregaSchema,
  entregasSchema,
  premiacaoSchema,
  sorteioSchema,
  sorteiosSchema,
} from "@/lib/validations/contract/resultado.schema";
import type { ExportacaoRequest } from "@/types/exportacao.interface";
import type { FiltroClassificacao } from "@/types/ranking.interface";
import type {
  EditarPremioRequest,
  FiltroEntregas,
  MudarStatusEntregaRequest,
  PublicarPremiacaoRequest,
} from "@/types/resultado.interface";
import { apiDownload } from "../api-client";
import { adminRequest, getAdminToken } from "../session/admin-session";

const base = (desafioId: string) => `/admin/desafios/${encodeURIComponent(desafioId)}`;

export const getRankingAdmin = (desafioId: string, query: FiltroClassificacao) =>
  adminRequest({ path: `${base(desafioId)}/ranking`, query, schema: rankingSchema });
export const getPremiacao = (desafioId: string, query: FiltroClassificacao) =>
  adminRequest({ path: `${base(desafioId)}/premiacao`, query, schema: premiacaoSchema });
export const updatePremio = (desafioId: string, posicao: number, body: EditarPremioRequest) =>
  adminRequest({ method: "PATCH", path: `${base(desafioId)}/premiacao/${posicao}`, body, schema: premiacaoSchema });
export const publishPremiacao = (desafioId: string, body: PublicarPremiacaoRequest) =>
  adminRequest({ method: "POST", path: `${base(desafioId)}/premiacao/publicacao`, body, schema: premiacaoSchema });
export const listSorteios = (desafioId: string) =>
  adminRequest({ path: `${base(desafioId)}/sorteios`, schema: sorteiosSchema });
export const createSorteio = (desafioId: string, idempotencyKey: string) =>
  adminRequest({ method: "POST", path: `${base(desafioId)}/sorteios`, idempotencyKey, schema: sorteioSchema });
export const listEntregas = (query: FiltroEntregas) =>
  adminRequest({ path: "/admin/entregas", query, schema: entregasSchema });
export const changeEntregaStatus = (inscricaoId: string, body: MudarStatusEntregaRequest) =>
  adminRequest({ method: "PATCH", path: `/admin/entregas/${encodeURIComponent(inscricaoId)}/status`, body, schema: entregaSchema });
export const changeEntregasStatus = (body: MudarStatusLote<EntregaStatus>) =>
  adminRequest({ method: "PATCH", path: "/admin/entregas/status", body, schema: loteSchema });
export const downloadExportacao = async (body: ExportacaoRequest) =>
  apiDownload({ method: "POST", path: "/admin/exportacoes", body, token: await getAdminToken() });
