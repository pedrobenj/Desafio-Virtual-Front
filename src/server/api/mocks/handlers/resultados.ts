import "server-only";
import { randomInt } from "node:crypto";
import { ENTREGA_STATUS, type EntregaStatus } from "@/enums/entrega-status.enum";
import { SITUACAO_PARTICIPACAO } from "@/enums/situacao-participacao.enum";
import {
  editarPremioRequestSchema,
  filtroClassificacaoSchema,
  filtroEntregasSchema,
  mudarStatusEntregaRequestSchema,
  mudarStatusEntregasRequestSchema,
  publicarPremiacaoRequestSchema,
} from "@/lib/validations/contract/resultado.schema";
import { regiaoOf } from "@/lib/utils/uf";
import type { Modalidade } from "@/enums/modalidade.enum";
import type { Entrega, FiltroEntregas } from "@/types/resultado.interface";
import { mockInstant } from "../clock";
import type { MockDesafio, MockInscricao, MockPremiacao } from "../entities.interface";
import { applyBatch, conflict, notFound, paginate, parseQuery, route, ruleError } from "../http";
import {
  defaultCategory,
  desafioById,
  desafioStatus,
  distanceOf,
  inscricaoById,
  isActive,
  isCompleted,
  participanteById,
  rankingOf,
  situationOf,
} from "../rules";
import { nextId, store } from "../store";

function premiacaoOf(desafioId: string, metaMetros: number, modalidade: Modalidade): MockPremiacao {
  return (store().premiacoes[`${desafioId}|${metaMetros}|${modalidade}`] ??= {
    premios: ["Troféu e camiseta", "Camiseta", "Squeeze"],
    entregues: [false, false, false],
    publicadaEm: null,
  });
}

function toPremiacao(desafio: MockDesafio, metaMetros: number, modalidade: Modalidade) {
  const premiacao = premiacaoOf(desafio.id, metaMetros, modalidade);
  const ranking = rankingOf(desafio.id, metaMetros, modalidade);
  const completed = store().inscricoes.filter((item) => item.desafioId === desafio.id && isCompleted(item));
  const status = desafioStatus(desafio);
  return {
    desafio: { id: desafio.id, nome: desafio.nome, status, inicio: desafio.inicio, fim: desafio.fim },
    metaMetros,
    modalidade,
    metasMetros: desafio.metasMetros,
    modalidades: desafio.modalidades,
    publicadaEm: premiacao.publicadaEm,
    podePublicar: status === "finalizado" && premiacao.publicadaEm === null && ranking.length > 0,
    colocados: ranking.slice(0, 3).map((entry, index) => ({
      posicao: entry.posicao,
      nome: entry.participante.nome,
      distanciaMetros: entry.distanciaMetros,
      premio: premiacao.premios[index]!,
      entregue: premiacao.entregues[index]!,
    })),
    medalhas: {
      concluintes: completed.length,
      entregues: completed.filter((item) => item.entregaStatus === "entregue").length,
    },
  };
}

function toEntrega(inscricao: MockInscricao): Entrega {
  const person = participanteById(inscricao.participanteId);
  const [cidade = "", uf = ""] = person.cidade.split(", ");
  return {
    inscricaoId: inscricao.id,
    desafioNome: desafioById(inscricao.desafioId).nome,
    participanteNome: person.nome,
    cidade,
    uf,
    distanciaMetros: distanceOf(inscricao),
    metaMetros: inscricao.metaMetros,
    situacao: situationOf(inscricao),
    status: inscricao.entregaStatus,
    forma: inscricao.formaEntrega,
  };
}

const drawPool = (desafioId: string) =>
  store().inscricoes.filter((item) => item.desafioId === desafioId && isActive(item));

const countBy = <K extends string>(keys: readonly K[], read: (key: K) => number) =>
  Object.fromEntries(keys.map((key) => [key, read(key)])) as Record<K, number>;

export function listEntregas(filter: FiltroEntregas) {
  const base = store()
    .inscricoes.filter(
      (item) =>
        (!filter.desafioId || item.desafioId === filter.desafioId) &&
        item.status !== "aguardando_pagamento",
    )
    .map(toEntrega)
    .filter((item) => (!filter.regiao || regiaoOf(item.uf) === filter.regiao) && (!filter.uf || item.uf === filter.uf));
  const items = base
    .filter(
      (item) =>
        (!filter.cidade || item.cidade === filter.cidade) &&
        (!filter.metaMetros || item.metaMetros === filter.metaMetros) &&
        (!filter.situacao || item.situacao === filter.situacao) &&
        (!filter.status || item.status === filter.status) &&
        (!filter.forma || item.forma === filter.forma),
    )
    .sort((a, b) => a.cidade.localeCompare(b.cidade, "pt-BR") || a.participanteNome.localeCompare(b.participanteNome, "pt-BR"));
  return { base, items };
}

function changeDelivery(id: string, status: EntregaStatus, expected: EntregaStatus): MockInscricao {
  const inscricao = inscricaoById(id);
  if (inscricao.entregaStatus !== expected) throw conflict();
  if (status !== "pendente" && !isCompleted(inscricao)) {
    throw ruleError("META_NAO_CONCLUIDA", "A medalha só é enviada depois que a meta é concluída.");
  }
  inscricao.entregaStatus = status;
  return inscricao;
}

export const resultadosRoutes = [
  route("GET /admin/desafios/:id/ranking", { auth: "admin" }, ({ params, query }) => {
    const desafio = desafioById(params.id!);
    const filter = parseQuery(filtroClassificacaoSchema, query);
    const category = defaultCategory(desafio);
    const metaMetros = filter.metaMetros ?? category.metaMetros;
    const modalidade = filter.modalidade ?? category.modalidade;
    const entries = rankingOf(desafio.id, metaMetros, modalidade).map((entry) => ({
      posicao: entry.posicao,
      nome: entry.participante.nome,
      distanciaMetros: entry.distanciaMetros,
    }));
    return {
      desafioNome: desafio.nome,
      metaMetros,
      modalidade,
      metasMetros: desafio.metasMetros,
      modalidades: desafio.modalidades,
      ...paginate(entries, filter.cursor, 50),
    };
  }),

  route("GET /admin/desafios/:id/premiacao", { auth: "admin" }, ({ params, query }) => {
    const desafio = desafioById(params.id!);
    const filter = parseQuery(filtroClassificacaoSchema, query);
    const category = defaultCategory(desafio);
    return toPremiacao(desafio, filter.metaMetros ?? category.metaMetros, filter.modalidade ?? category.modalidade);
  }),

  route(
    "PATCH /admin/desafios/:id/premiacao/:posicao",
    { auth: "admin", body: editarPremioRequestSchema },
    ({ params, body }) => {
      const desafio = desafioById(params.id!);
      const index = Number(params.posicao) - 1;
      if (![0, 1, 2].includes(index)) throw notFound("Colocação");
      const premiacao = premiacaoOf(desafio.id, body.metaMetros, body.modalidade);
      if (body.entregue !== undefined) {
        if (desafioStatus(desafio) !== "finalizado") {
          throw ruleError("DESAFIO_NAO_TERMINOU", "Espere o desafio terminar para entregar prêmios.");
        }
        premiacao.entregues[index] = body.entregue;
      }
      if (body.premio) premiacao.premios[index] = body.premio;
      return toPremiacao(desafio, body.metaMetros, body.modalidade);
    },
  ),

  route(
    "POST /admin/desafios/:id/premiacao/publicacao",
    { auth: "admin", body: publicarPremiacaoRequestSchema },
    ({ params, body }) => {
      const desafio = desafioById(params.id!);
      if (!toPremiacao(desafio, body.metaMetros, body.modalidade).podePublicar) {
        throw ruleError("PUBLICACAO_BLOQUEADA", "Este resultado ainda não pode ser publicado.");
      }
      premiacaoOf(desafio.id, body.metaMetros, body.modalidade).publicadaEm = mockInstant();
      return toPremiacao(desafio, body.metaMetros, body.modalidade);
    },
  ),

  route("GET /admin/desafios/:id/sorteios", { auth: "admin" }, ({ params }) => {
    const desafio = desafioById(params.id!);
    return {
      items: store().sorteios[desafio.id] ?? [],
      nextCursor: null,
      elegiveisAgora: drawPool(desafio.id).length,
    };
  }),

  route("POST /admin/desafios/:id/sorteios", { auth: "admin", status: 201 }, ({ params, admin }) => {
    const desafio = desafioById(params.id!);
    const pool = drawPool(desafio.id);
    if (!pool.length) throw ruleError("SEM_ELEGIVEIS", "Ainda não há inscrições para sortear.");
    const winner = pool[randomInt(pool.length)]!;
    const person = participanteById(winner.participanteId);
    const sorteio = {
      id: nextId("sor"),
      realizadoEm: mockInstant(),
      autor: admin.nome,
      elegiveis: pool.length,
      ganhador: { nome: person.nome, codigo: winner.codigo, cidade: person.cidade },
    };
    // Sortear de novo nunca apaga o anterior.
    (store().sorteios[desafio.id] ??= []).unshift(sorteio);
    return sorteio;
  }),

  route("GET /admin/entregas", { auth: "admin" }, ({ query }) => {
    const filter = parseQuery(filtroEntregasSchema, query);
    const { base, items } = listEntregas(filter);
    const unique = (values: string[]) => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));
    return {
      ...paginate(items, filter.cursor, 50),
      cidades: unique(base.map((item) => item.cidade)),
      resumo: {
        participantes: items.length,
        cidades: unique(items.map((item) => item.cidade)).length,
        porStatus: countBy(ENTREGA_STATUS, (status) =>
          items.filter((item) => item.status === status && item.situacao !== "cancelado").length,
        ),
        porSituacao: countBy(SITUACAO_PARTICIPACAO, (situacao) =>
          items.filter((item) => item.situacao === situacao).length,
        ),
      },
    };
  }),

  route(
    "PATCH /admin/entregas/:inscricaoId/status",
    { auth: "admin", body: mudarStatusEntregaRequestSchema },
    ({ params, body }) => {
      return toEntrega(changeDelivery(params.inscricaoId!, body.status, body.statusEsperado));
    },
  ),
  route("PATCH /admin/entregas/status", { auth: "admin", body: mudarStatusEntregasRequestSchema }, ({ body }) =>
    applyBatch(body.ids, (id) => changeDelivery(id, body.status, body.statusEsperado)),
  ),
];
