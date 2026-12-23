import "server-only";
import {
  editarInscricaoRequestSchema,
  filtroInscricoesSchema,
  lancarKmAdminRequestSchema,
  mudarStatusInscricaoRequestSchema,
} from "@/lib/validations/contract/admin-inscricao.schema";
import type { FiltroInscricoes } from "@/types/admin-inscricao.interface";
import { mockInstant } from "../clock";
import { conflict, paginate, parseQuery, route, ruleError } from "../http";
import { toInscricaoAdmin } from "../presenters";
import {
  assertRun,
  desafioById,
  desafioStatus,
  fireMilestones,
  holdsSeat,
  inscricaoById,
  isActive,
  isUnpaidFor,
  participanteById,
  runsOf,
} from "../rules";
import { nextId, store } from "../store";

const fold = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function filterInscricoes(filter: FiltroInscricoes) {
  const term = fold(filter.busca ?? "");
  const digits = term.replace(/\D/g, "");
  const items = store().inscricoes.filter((item) => {
    if (filter.status && item.status !== filter.status) return false;
    if (filter.desafioId && item.desafioId !== filter.desafioId) return false;
    if (filter.metaMetros && item.metaMetros !== filter.metaMetros) return false;
    if (filter.de && item.data < filter.de) return false;
    if (filter.ate && item.data > filter.ate) return false;
    if (filter.ativas && !isActive(item)) return false;
    if (filter.semPagarDias) {
      if (item.status !== "aguardando_pagamento" || !isUnpaidFor(item.data, filter.semPagarDias)) return false;
      // Não há o que cobrar de um desafio que já acabou.
      if (desafioStatus(desafioById(item.desafioId)) === "finalizado") return false;
    }
    if (!term) return true;
    const person = participanteById(item.participanteId);
    return (
      fold(person.nome).includes(term) ||
      fold(item.codigo).includes(term) ||
      (digits.length >= 3 && person.whatsapp.includes(digits))
    );
  });
  return filter.ativas
    ? items.sort((a, b) =>
        participanteById(a.participanteId).nome.localeCompare(participanteById(b.participanteId).nome, "pt-BR"),
      )
    : items.sort((a, b) => b.data.localeCompare(a.data));
}

export const inscricoesRoutes = [
  route("GET /admin/inscricoes", { auth: "admin" }, ({ query }) => {
    const filter = parseQuery(filtroInscricoesSchema, query);
    const items = filterInscricoes(filter);
    const paid = items.filter((item) => item.status === "pago");
    const page = paginate(items, filter.cursor, filter.limite ?? 10);
    return {
      items: page.items.map(toInscricaoAdmin),
      nextCursor: page.nextCursor,
      resumo: {
        listadas: items.length,
        pagas: paid.length,
        cortesias: items.filter((item) => item.status === "cortesia").length,
        recebidoCentavos: paid.reduce((sum, item) => sum + item.valorCentavos, 0),
      },
    };
  }),

  route(
    "PATCH /admin/inscricoes/:id",
    { auth: "admin", body: editarInscricaoRequestSchema },
    ({ params, body }) => {
      const inscricao = inscricaoById(params.id!);
      if (body.desafioId && body.desafioId !== inscricao.desafioId) {
        const target = desafioById(body.desafioId);
        if (runsOf(inscricao.id).length) {
          throw ruleError("INSCRICAO_COM_KM", "Esta inscrição já tem km lançados e não pode trocar de desafio.");
        }
        if (store().inscricoes.some((item) => item.participanteId === inscricao.participanteId && item.desafioId === target.id && holdsSeat(item))) {
          throw conflict("A pessoa já está inscrita nesse desafio.");
        }
        inscricao.desafioId = target.id;
      }
      if (body.metaMetros) inscricao.metaMetros = body.metaMetros;
      if (body.nome) participanteById(inscricao.participanteId).nome = body.nome;
      fireMilestones(inscricao);
      return toInscricaoAdmin(inscricao);
    },
  ),

  route(
    "PATCH /admin/inscricoes/:id/status",
    { auth: "admin", body: mudarStatusInscricaoRequestSchema },
    ({ params, body }) => {
      const inscricao = inscricaoById(params.id!);
      if (inscricao.status !== body.statusEsperado) throw conflict();
      inscricao.status = body.status;
      return toInscricaoAdmin(inscricao);
    },
  ),

  route("DELETE /admin/inscricoes/:id", { auth: "admin", status: 204 }, ({ params }) => {
    const db = store();
    const inscricao = inscricaoById(params.id!);
    db.inscricoes = db.inscricoes.filter((item) => item.id !== inscricao.id);
    db.registros = db.registros.filter((item) => item.inscricaoId !== inscricao.id);
    db.marcos = db.marcos.filter((item) => item.inscricaoId !== inscricao.id);
    return null;
  }),

  route(
    "POST /admin/inscricoes/:id/registros",
    { auth: "admin", body: lancarKmAdminRequestSchema, status: 201 },
    ({ params, body, admin }) => {
      const inscricao = inscricaoById(params.id!);
      assertRun(inscricao, body, true);
      const registroId = nextId("reg");
      store().registros.push({
        id: registroId,
        inscricaoId: inscricao.id,
        ...body,
        temFoto: false,
        criadoEm: mockInstant(),
        excluido: false,
        autor: admin.nome,
      });
      return { registroId, marcosNovos: fireMilestones(inscricao), inscricao: toInscricaoAdmin(inscricao) };
    },
  ),

  route("DELETE /admin/registros/:id", { auth: "admin", status: 204 }, ({ params }) => {
    const registro = store().registros.find((item) => item.id === params.id);
    if (registro) registro.excluido = true;
    return null;
  }),
];
