import "server-only";
import type { ConferenciaTipo } from "@/enums/conferencia-tipo.enum";
import {
  editarParticipanteRequestSchema,
  filtroParticipantesSchema,
  resolverConferenciaRequestSchema,
} from "@/lib/validations/contract/participante.schema";
import type { Conferencia } from "@/types/participante.interface";
import type { MockParticipante } from "../entities.interface";
import { conflict, notFound, paginate, parseQuery, route, ruleError } from "../http";
import { cityLabel, findCep, findMunicipio } from "../municipios";
import { totalDistance } from "../presenters";
import { distanceOf, isActive, isCompleted, participanteById, progressOf } from "../rules";
import { store } from "../store";

const inscricoesOf = (participanteId: string) =>
  store().inscricoes.filter((item) => item.participanteId === participanteId);

export function pendingReviews(): Conferencia[] {
  const db = store();
  const items: Conferencia[] = [];
  const add = (tipo: ConferenciaTipo, person: MockParticipante, atual: string, sugestao: string | null) => {
    const id = `${tipo}~${person.id}`;
    if (db.conferenciasResolvidas.includes(id)) return;
    items.push({ id, tipo, participante: { id: person.id, nome: person.nome, whatsapp: person.whatsapp }, atual, sugestao });
  };
  for (const [index, person] of db.participantes.entries()) {
    const expected = findCep(person.cep);
    const expectedCity = expected && `${expected.cidade}, ${expected.uf}`;
    if (expectedCity && person.cidade !== expectedCity) add("cidade_diverge_do_cep", person, person.cidade, expectedCity);
    if (!person.cep) add("sem_cep", person, `${person.cidade}, CEP não informado`, null);
    if (!person.nome.includes(" ")) add("nome_incompleto", person, person.nome, null);
    const twin = db.participantes.slice(0, index).find((item) => item.nome === person.nome);
    if (twin) add("possivel_duplicado", person, person.cidade, `${twin.nome}, ${twin.cidade}`);
  }
  return items;
}

/** O que sair da lista por qualquer correção conta como conferido. */
function trackReviews<T>(change: () => T): T {
  const before = pendingReviews().length;
  const result = change();
  store().conferidas += Math.max(0, before - pendingReviews().length);
  return result;
}

function reviewList() {
  const items = pendingReviews();
  return {
    items: items.slice(0, 100),
    nextCursor: null,
    resumo: { pendentes: items.length, conferidas: store().conferidas },
  };
}

function toFicha(person: MockParticipante) {
  const items = inscricoesOf(person.id);
  return {
    ...person,
    medalhas: items.filter(isCompleted).length,
    distanciaMetros: totalDistance(items),
    inscricoes: items.map((item) => {
      const { distanciaMetros, metaMetros, percentual } = progressOf(item);
      return {
        id: item.id,
        desafioNome: store().desafios.find((desafio) => desafio.id === item.desafioId)!.nome,
        status: item.status,
        distanciaMetros,
        metaMetros,
        percentual,
      };
    }),
  };
}

export const participantesRoutes = [
  route("GET /admin/participantes", { auth: "admin" }, ({ query }) => {
    const filter = parseQuery(filtroParticipantesSchema, query);
    const db = store();
    const term = (filter.busca ?? "").toLowerCase();
    const digits = term.replace(/\D/g, "");
    const people = db.participantes
      .map((person) => ({ person, inscricoes: inscricoesOf(person.id) }))
      .sort((a, b) => a.person.nome.localeCompare(b.person.nome, "pt-BR"));
    const filtered = people.filter(({ person, inscricoes }) => {
      if (filter.segmento === "voltaram" && inscricoes.length < 2) return false;
      if (filter.segmento === "sem_pagamento" && inscricoes.some(isActive)) return false;
      if (!term) return true;
      return (
        `${person.nome} ${person.cidade}`.toLowerCase().includes(term) ||
        (digits.length >= 3 && person.whatsapp.includes(digits))
      );
    });
    const page = paginate(filtered, filter.cursor, 12);
    return {
      items: page.items.map(({ person, inscricoes }) => ({
        id: person.id,
        nome: person.nome,
        whatsapp: person.whatsapp,
        cidade: person.cidade,
        desafios: inscricoes.length,
        distanciaMetros: totalDistance(inscricoes),
      })),
      nextCursor: page.nextCursor,
      resumo: {
        pessoas: people.length,
        voltaram: people.filter((entry) => entry.inscricoes.length > 1).length,
        distanciaMetros: db.inscricoes.reduce((sum, item) => sum + distanceOf(item), 0),
        conferenciasPendentes: pendingReviews().length,
      },
    };
  }),

  route("GET /admin/participantes/:id", { auth: "admin" }, ({ params }) =>
    toFicha(participanteById(params.id!)),
  ),

  route(
    "PATCH /admin/participantes/:id",
    { auth: "admin", body: editarParticipanteRequestSchema },
    ({ params, body }) => {
      const person = participanteById(params.id!);
      if (store().participantes.some((item) => item.id !== person.id && item.whatsapp === body.whatsapp)) {
        throw conflict("Este WhatsApp já é de outro participante.");
      }
      const municipio = findMunicipio(body.codigoIbge);
      if (!municipio) throw ruleError("MUNICIPIO_INVALIDO", "Escolha a cidade na lista.");
      return trackReviews(() => {
        Object.assign(person, body, { cidade: cityLabel(municipio) });
        return toFicha(person);
      });
    },
  ),

  route("GET /admin/conferencias", { auth: "admin" }, reviewList),

  route(
    "POST /admin/conferencias/:id/resolucao",
    { auth: "admin", body: resolverConferenciaRequestSchema },
    ({ params, body }) => {
      const db = store();
      const review = pendingReviews().find((item) => item.id === params.id);
      if (!review) throw notFound("Item de conferência");
      trackReviews(() => {
        if (body.acao === "esta_certo") {
          db.conferenciasResolvidas.push(review.id);
          return;
        }
        const person = participanteById(review.participante.id);
        if (review.tipo === "cidade_diverge_do_cep") {
          const expected = findCep(person.cep)!;
          Object.assign(person, { cidade: `${expected.cidade}, ${expected.uf}`, codigoIbge: expected.codigoIbge });
        } else if (review.tipo === "possivel_duplicado") {
          const twin = db.participantes.find((item) => item.nome === person.nome && item.id !== person.id)!;
          const repeated = inscricoesOf(person.id).some((item) =>
            inscricoesOf(twin.id).some((other) => other.desafioId === item.desafioId),
          );
          if (repeated) throw conflict("Os dois cadastros estão no mesmo desafio. Resolva a inscrição repetida antes.");
          for (const item of inscricoesOf(person.id)) item.participanteId = twin.id;
          for (const item of db.comprasCombo) if (item.participanteId === person.id) item.participanteId = twin.id;
          db.participantes = db.participantes.filter((item) => item.id !== person.id);
        } else {
          throw ruleError("SEM_SUGESTAO", "Este item precisa de correção manual.");
        }
      });
      return reviewList();
    },
  ),
];
