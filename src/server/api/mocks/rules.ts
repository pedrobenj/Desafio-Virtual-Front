import "server-only";
import type { DesafioStatus } from "@/enums/desafio-status.enum";
import type { Modalidade } from "@/enums/modalidade.enum";
import type { SituacaoParticipacao } from "@/enums/situacao-participacao.enum";
import type { MarcoPercentual, Progresso } from "@/types/painel.interface";
import { addDays, daysBetween, maxDay, minDay, mockInstant, MOCK_TODAY } from "./clock";
import type { MockDesafio, MockInscricao, MockParticipante, MockProduto, MockRegistro } from "./entities.interface";
import { notFound, ruleError } from "./http";
import { store } from "./store";

export function findOrThrow<T extends { id: string }>(items: T[], id: string, label: string): T {
  const item = items.find((candidate) => candidate.id === id);
  if (!item) throw notFound(label);
  return item;
}

export const desafioById = (id: string) => findOrThrow(store().desafios, id, "Desafio");
export const inscricaoById = (id: string) => findOrThrow(store().inscricoes, id, "Cadastro de inscrição");
export const participanteById = (id: string): MockParticipante =>
  findOrThrow(store().participantes, id, "Participante");

export function desafioStatus(desafio: MockDesafio): DesafioStatus {
  if (MOCK_TODAY < desafio.inicio) return "em_breve";
  return MOCK_TODAY > desafio.fim ? "finalizado" : "em_andamento";
}

export const isActive = (inscricao: MockInscricao) =>
  inscricao.status === "pago" || inscricao.status === "cortesia";

export const holdsSeat = (inscricao: MockInscricao) =>
  isActive(inscricao) || inscricao.status === "aguardando_pagamento";

export function runsOf(inscricaoId: string): MockRegistro[] {
  return store()
    .registros.filter((registro) => registro.inscricaoId === inscricaoId && !registro.excluido)
    .sort((a, b) => a.data.localeCompare(b.data) || a.criadoEm.localeCompare(b.criadoEm));
}

export function distanceOf(inscricao: MockInscricao): number {
  if (!isActive(inscricao)) return 0;
  return runsOf(inscricao.id).reduce((sum, run) => sum + run.distanciaMetros, 0);
}

export const isCompleted = (inscricao: MockInscricao) =>
  isActive(inscricao) && distanceOf(inscricao) >= inscricao.metaMetros;

export function situationOf(inscricao: MockInscricao): SituacaoParticipacao {
  if (!isActive(inscricao)) return "cancelado";
  return isCompleted(inscricao) ? "concluido" : "ativo";
}

export function progressOf(inscricao: MockInscricao): Progresso {
  const desafio = desafioById(inscricao.desafioId);
  const distanciaMetros = distanceOf(inscricao);
  const restanteMetros = Math.max(0, inscricao.metaMetros - distanciaMetros);
  const from = maxDay(MOCK_TODAY, desafio.inicio);
  const diasRestantes = from > desafio.fim ? 0 : daysBetween(from, desafio.fim) + 1;
  return {
    distanciaMetros,
    metaMetros: inscricao.metaMetros,
    percentual: Math.min(100, Math.floor((distanciaMetros / inscricao.metaMetros) * 1000) / 10),
    restanteMetros,
    diasRestantes,
    mediaDiariaMetros:
      diasRestantes > 0 && restanteMetros > 0 ? Math.ceil(restanteMetros / diasRestantes) : null,
  };
}

/** Por desafio, meta e modalidade. No empate, vale quem chegou primeiro ao total. */
export function rankingOf(desafioId: string, metaMetros: number, modalidade: Modalidade) {
  return store()
    .inscricoes.filter(
      (item) =>
        item.desafioId === desafioId &&
        item.metaMetros === metaMetros &&
        item.modalidade === modalidade &&
        isActive(item),
    )
    .map((inscricao) => {
      const runs = runsOf(inscricao.id);
      return {
        inscricao,
        participante: participanteById(inscricao.participanteId),
        distanciaMetros: runs.reduce((sum, run) => sum + run.distanciaMetros, 0),
        reachedAt: runs.reduce((last, run) => (run.criadoEm > last ? run.criadoEm : last), ""),
      };
    })
    .filter((entry) => entry.distanciaMetros > 0)
    .sort((a, b) => b.distanciaMetros - a.distanciaMetros || a.reachedAt.localeCompare(b.reachedAt))
    .map((entry, index) => ({ ...entry, posicao: index + 1 }));
}

/** Categoria com mais gente, para abrir ranking e premiação já com conteúdo. */
export function defaultCategory(desafio: MockDesafio): { metaMetros: number; modalidade: Modalidade } {
  const counts = new Map<string, number>();
  for (const item of store().inscricoes) {
    if (item.desafioId !== desafio.id || !isActive(item)) continue;
    const key = `${item.metaMetros}|${item.modalidade}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const top = [...counts].sort((a, b) => b[1] - a[1])[0]?.[0].split("|");
  return {
    metaMetros: Number(top?.[0] ?? desafio.metasMetros[0]),
    modalidade: (top?.[1] as Modalidade | undefined) ?? desafio.modalidades[0]!,
  };
}

export function launchWindow(inscricao: MockInscricao, asAdmin: boolean) {
  const desafio = desafioById(inscricao.desafioId);
  const dataMaxima = minDay(desafio.fim, MOCK_TODAY);
  const limit = desafio.regras.diasRetroativos;
  const dataMinima =
    asAdmin || limit === null ? desafio.inicio : maxDay(desafio.inicio, addDays(MOCK_TODAY, -limit));
  const status = desafioStatus(desafio);
  let motivoBloqueio: string | null = null;
  if (!isActive(inscricao)) motivoBloqueio = "A inscrição ainda não está paga.";
  else if (status === "em_breve") motivoBloqueio = "Este desafio ainda não começou.";
  else if (status === "finalizado" && !asAdmin) motivoBloqueio = "Este desafio já terminou.";
  return { permitido: motivoBloqueio === null, motivoBloqueio, dataMinima, dataMaxima };
}

export function assertRun(
  inscricao: MockInscricao,
  run: { data: string; distanciaMetros: number },
  asAdmin: boolean,
) {
  const window = launchWindow(inscricao, asAdmin);
  if (window.motivoBloqueio) throw ruleError("LANCAMENTO_BLOQUEADO", window.motivoBloqueio);
  if (run.data < window.dataMinima || run.data > window.dataMaxima) {
    throw ruleError("DATA_FORA_DO_PERIODO", "A data precisa estar no período permitido e não pode ser futura.");
  }
  const max = desafioById(inscricao.desafioId).regras.maximoPorRegistroMetros;
  if (max !== null && run.distanciaMetros > max) {
    throw ruleError("DISTANCIA_ACIMA_DO_MAXIMO", `O máximo por lançamento neste desafio é ${max / 1000} km.`);
  }
}

/** Cada marco dispara uma vez por inscrição, mesmo que os km caiam e subam de novo. */
export function fireMilestones(inscricao: MockInscricao): MarcoPercentual[] {
  const db = store();
  const distance = distanceOf(inscricao);
  return ([25, 50, 75, 100] as MarcoPercentual[]).filter((percentual) => {
    if (distance * 100 < inscricao.metaMetros * percentual) return false;
    const exists = db.marcos.some(
      (marco) => marco.inscricaoId === inscricao.id && marco.percentual === percentual,
    );
    if (!exists) {
      db.marcos.push({ inscricaoId: inscricao.id, percentual, atingidoEm: mockInstant() });
    }
    return !exists;
  });
}

export function medalStock(desafio: MockDesafio) {
  const reservadas = store().inscricoes.filter(
    (item) => item.desafioId === desafio.id && isActive(item),
  ).length;
  const balance = desafio.medalha.produzidas - reservadas;
  return { reservadas, livres: Math.max(0, balance), faltam: Math.max(0, -balance) };
}

/** Prazo que faz um pagamento virar pendência do dia. */
export const DIAS_PAGAMENTO_PARADO = 2;
const FATIA_LIVRE_MINIMA = 0.1;
const UNIDADES_MINIMAS = 5;

export const isUnpaidFor = (data: string, dias: number) => data <= addDays(MOCK_TODAY, -dias);

/** Desafio encerrado não reserva mais medalha: só preocupa se faltar. */
export function isMedalLow(desafio: MockDesafio): boolean {
  const { livres, faltam } = medalStock(desafio);
  return faltam > 0 || (desafioStatus(desafio) !== "finalizado" && livres <= desafio.medalha.produzidas * FATIA_LIVRE_MINIMA);
}

export const isProductLow = (produto: MockProduto) => produto.ativo && produto.estoque <= UNIDADES_MINIMAS;

/** Público vê só primeiro nome e inicial do sobrenome. */
export function publicName(name: string): string {
  const parts = name.trim().split(/\s+/);
  const last = parts.length > 1 ? parts[parts.length - 1] : undefined;
  return last ? `${parts[0]} ${last[0]}.` : parts[0]!;
}

export const maskWhatsapp = (whatsapp: string) => `(${whatsapp.slice(3, 5)}) •••••-${whatsapp.slice(-4)}`;
