import "server-only";
import type { InscricaoAdmin } from "@/types/admin-inscricao.interface";
import type { DesafioAdmin, DesafioDetalhe, DesafioResumo } from "@/types/desafio.interface";
import type { InscricaoPublica } from "@/types/inscricao.interface";
import type { PainelDetalhe, PainelInscricao, MarcoPercentual } from "@/types/painel.interface";
import type { NivelAcesso } from "@/enums/nivel-acesso.enum";
import { daysBetween } from "./clock";
import type { MockDesafio, MockInscricao } from "./entities.interface";
import {
  desafioById,
  desafioStatus,
  distanceOf,
  holdsSeat,
  isActive,
  isCompleted,
  launchWindow,
  participanteById,
  progressOf,
  rankingOf,
  runsOf,
} from "./rules";
import { store } from "./store";

const seatsTaken = (desafioId: string) =>
  store().inscricoes.filter((item) => item.desafioId === desafioId && holdsSeat(item)).length;

/** Compra de combo que espera pagamento guarda a vaga: pago, o combo entra em todos os desafios. */
function seatsHeldByCombo(desafioId: string) {
  const db = store();
  return db.comprasCombo.filter(
    (compra) =>
      compra.status === "aguardando_pagamento" &&
      compra.desafioIds.includes(desafioId) &&
      !db.inscricoes.some((item) => item.participanteId === compra.participanteId && item.desafioId === desafioId && holdsSeat(item)),
  ).length;
}

export function toDesafioResumo(desafio: MockDesafio): DesafioResumo {
  const vagasRestantes =
    desafio.vagasTotais === null ? null : Math.max(0, desafio.vagasTotais - seatsTaken(desafio.id) - seatsHeldByCombo(desafio.id));
  return {
    id: desafio.id,
    slug: desafio.slug,
    nome: desafio.nome,
    capa: { ilustracao: desafio.ilustracao, url: null },
    inicio: desafio.inicio,
    fim: desafio.fim,
    status: desafioStatus(desafio),
    inscricoesAbertas:
      desafio.inscricoesAbertas && vagasRestantes !== 0 && desafioStatus(desafio) !== "finalizado",
    vagasTotais: desafio.vagasTotais,
    vagasRestantes,
    precoCentavos: desafio.precoCentavos,
    metasMetros: desafio.metasMetros,
    modalidades: desafio.modalidades,
  };
}

export function toDesafioDetalhe(desafio: MockDesafio): DesafioDetalhe {
  return {
    ...toDesafioResumo(desafio),
    descricao: desafio.descricao,
    diasTotais: daysBetween(desafio.inicio, desafio.fim) + 1,
    freteTipo: desafio.freteTipo,
    formasEntrega: desafio.formasEntrega,
    regras: desafio.regras,
  };
}

export function toDesafioAdmin(desafio: MockDesafio): DesafioAdmin {
  return {
    ...toDesafioDetalhe(desafio),
    // No admin vale a chave gravada, não o resultado de vagas e datas.
    inscricoesAbertas: desafio.inscricoesAbertas,
    publicado: desafio.publicado,
    inscritos: seatsTaken(desafio.id),
    grupoWhatsapp: desafio.grupoWhatsapp,
  };
}

export function toInscricaoPublica(inscricao: MockInscricao): InscricaoPublica {
  const desafio = desafioById(inscricao.desafioId);
  return {
    codigo: inscricao.codigo,
    status: inscricao.status,
    primeiroNome: participanteById(inscricao.participanteId).nome.split(" ")[0]!,
    desafio: { nome: desafio.nome, slug: desafio.slug, capa: { ilustracao: desafio.ilustracao, url: null } },
    metaMetros: inscricao.metaMetros,
    modalidade: inscricao.modalidade,
    valorCentavos: inscricao.valorCentavos,
    cobranca: inscricao.status === "aguardando_pagamento" ? inscricao.cobranca : null,
  };
}

const toEntrega = (inscricao: MockInscricao) =>
  isCompleted(inscricao)
    ? { status: inscricao.entregaStatus, forma: inscricao.formaEntrega, codigoRastreio: null }
    : null;

const toDesafioPainel = (desafio: MockDesafio) => ({
  nome: desafio.nome,
  slug: desafio.slug,
  capa: { ilustracao: desafio.ilustracao, url: null },
  inicio: desafio.inicio,
  fim: desafio.fim,
  status: desafioStatus(desafio),
});

export function toPainelInscricao(inscricao: MockInscricao): PainelInscricao {
  return {
    codigo: inscricao.codigo,
    status: inscricao.status,
    desafio: toDesafioPainel(desafioById(inscricao.desafioId)),
    progresso: progressOf(inscricao),
    concluida: isCompleted(inscricao),
    entrega: toEntrega(inscricao),
  };
}

export function toPainelDetalhe(inscricao: MockInscricao, nivelAcesso: NivelAcesso): PainelDetalhe {
  const desafio = desafioById(inscricao.desafioId);
  const ranking = rankingOf(desafio.id, inscricao.metaMetros, inscricao.modalidade);
  const mine = ranking.find((entry) => entry.inscricao.id === inscricao.id);
  let acumuladoMetros = 0;
  const registros = runsOf(inscricao.id).map((run) => ({
    id: run.id,
    data: run.data,
    distanciaMetros: run.distanciaMetros,
    acumuladoMetros: (acumuladoMetros += run.distanciaMetros),
    observacao: run.observacao,
    temFoto: run.temFoto,
  }));
  return {
    codigo: inscricao.codigo,
    participanteNome: participanteById(inscricao.participanteId).nome,
    nivelAcesso,
    status: inscricao.status,
    modalidade: inscricao.modalidade,
    desafio: {
      ...toDesafioPainel(desafio),
      grupoWhatsapp: isActive(inscricao) ? desafio.grupoWhatsapp : null,
      rankingPublico: desafio.regras.rankingPublico,
    },
    progresso: progressOf(inscricao),
    marcos: ([25, 50, 75, 100] as MarcoPercentual[]).map((percentual) => ({
      percentual,
      atingidoEm:
        store().marcos.find(
          (marco) => marco.inscricaoId === inscricao.id && marco.percentual === percentual,
        )?.atingidoEm ?? null,
    })),
    ranking: mine ? { posicao: mine.posicao, total: ranking.length } : null,
    registros: registros.reverse(),
    lancamento: {
      ...launchWindow(inscricao, false),
      maximoPorRegistroMetros: desafio.regras.maximoPorRegistroMetros,
      fotoObrigatoria: desafio.regras.fotoObrigatoria,
      podeCorrigir: desafio.regras.correcaoPeloParticipante,
    },
    entrega: toEntrega(inscricao),
  };
}

export function toInscricaoAdmin(inscricao: MockInscricao): InscricaoAdmin {
  const participante = participanteById(inscricao.participanteId);
  const desafio = desafioById(inscricao.desafioId);
  return {
    id: inscricao.id,
    codigo: inscricao.codigo,
    participante: {
      id: participante.id,
      nome: participante.nome,
      whatsapp: participante.whatsapp,
      cidade: participante.cidade,
    },
    desafio: { id: desafio.id, nome: desafio.nome },
    modalidade: inscricao.modalidade,
    status: inscricao.status,
    data: inscricao.data,
    valorCentavos: inscricao.valorCentavos,
    formaPagamento: inscricao.formaPagamento,
    progresso: progressOf(inscricao),
    lancamento: launchWindow(inscricao, true),
  };
}

export const totalDistance = (items: MockInscricao[]) =>
  items.reduce((sum, item) => sum + distanceOf(item), 0);
