import "server-only";
import { NOTIFICACAO_AUTOMATICA } from "@/enums/notificacao-automatica.enum";
import { PUBLICO_NOTIFICACAO, type PublicoNotificacao } from "@/enums/publico-notificacao.enum";
import { formatKmValue } from "@/lib/utils/format";
import { enviarNotificacaoRequestSchema, mudarAutomaticaRequestSchema } from "@/lib/validations/contract/comunicacao.schema";
import { addDays, mockInstant, MOCK_TODAY } from "../clock";
import type { MockInscricao } from "../entities.interface";
import { all, notFound, route, ruleError } from "../http";
import { desafioById, desafioStatus, isActive, isCompleted, participanteById, progressOf, runsOf } from "../rules";
import { nextId, store } from "../store";

const TEMPLATES: Record<PublicoNotificacao, string> = {
  todos: "Oi, {nome}! Tem novidade no {desafio}.",
  falta_pagar: "Oi, {nome}! Sua vaga no {desafio} está guardada. Finalize o pagamento para entrar.",
  sem_registro_7_dias: "Oi, {nome}! Sentimos sua falta no {desafio}. Faltam {falta} km para a medalha.",
  perto_da_meta: "Reta final, {nome}! Faltam só {falta} km para a sua medalha do {desafio}.",
  concluiram: "Parabéns, {nome}! Você concluiu o {desafio}. Sua medalha já entra na lista de envio.",
};

const MATCHERS: Record<PublicoNotificacao, (item: MockInscricao) => boolean> = {
  todos: isActive,
  falta_pagar: (item) => item.status === "aguardando_pagamento",
  sem_registro_7_dias: (item) => {
    if (!isActive(item) || isCompleted(item)) return false;
    if (desafioStatus(desafioById(item.desafioId)) !== "em_andamento") return false;
    return (runsOf(item.id).at(-1)?.data ?? "") < addDays(MOCK_TODAY, -7);
  },
  perto_da_meta: (item) => {
    const { percentual } = progressOf(item);
    return isActive(item) && percentual >= 75 && percentual < 100;
  },
  concluiram: isCompleted,
};

const audience = (desafioId: string, publico: PublicoNotificacao) =>
  store().inscricoes.filter((item) => item.desafioId === desafioId && MATCHERS[publico](item));

export const comunicacaoRoutes = [
  route("GET /admin/desafios/:id/publicos", { auth: "admin" }, ({ params }) => {
    const desafio = desafioById(params.id!);
    return all(
      PUBLICO_NOTIFICACAO.map((publico) => {
        const items = audience(desafio.id, publico);
        const first = items[0];
        return {
          publico,
          quantidade: items.length,
          modelo: TEMPLATES[publico],
          exemplo: first
            ? {
                nome: participanteById(first.participanteId).nome.split(" ")[0]!,
                falta: formatKmValue(progressOf(first).restanteMetros, 1),
                desafio: desafio.nome,
              }
            : null,
        };
      }),
    );
  }),
  route("GET /admin/notificacoes", { auth: "admin" }, () => all(store().notificacoes)),
  route(
    "POST /admin/notificacoes",
    { auth: "admin", body: enviarNotificacaoRequestSchema, status: 201 },
    ({ body }) => {
      const destinatarios = audience(desafioById(body.desafioId).id, body.publico).length;
      if (!destinatarios) throw ruleError("SEM_DESTINATARIOS", "Ninguém neste grupo agora.");
      const notificacao = {
        id: nextId("not"),
        publico: body.publico,
        mensagem: body.mensagem,
        destinatarios,
        enviadaEm: mockInstant(),
        modo: "simulado" as const,
      };
      store().notificacoes.unshift(notificacao);
      return notificacao;
    },
  ),
  route("GET /admin/notificacoes/automaticas", { auth: "admin" }, () =>
    all(NOTIFICACAO_AUTOMATICA.map((tipo) => ({ tipo, ativa: store().automaticas[tipo] }))),
  ),
  route(
    "PATCH /admin/notificacoes/automaticas/:tipo",
    { auth: "admin", body: mudarAutomaticaRequestSchema },
    ({ params, body }) => {
      const tipo = NOTIFICACAO_AUTOMATICA.find((item) => item === params.tipo);
      if (!tipo) throw notFound("Tipo de mensagem");
      store().automaticas[tipo] = body.ativa;
      return { tipo, ativa: body.ativa };
    },
  ),
];
