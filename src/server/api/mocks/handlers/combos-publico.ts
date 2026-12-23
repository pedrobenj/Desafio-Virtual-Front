import "server-only";
import { comprarComboRequestSchema } from "@/lib/validations/contract/combo-publico.schema";
import type { ComboPublico, CompraComboPublica, ComprarComboRequest } from "@/types/combo-publico.interface";
import { MOCK_TODAY } from "../clock";
import type { MockCombo, MockCompraCombo } from "../entities.interface";
import { all, conflict, notFound, route, ruleError } from "../http";
import { toDesafioResumo } from "../presenters";
import { desafioById, holdsSeat, participanteById } from "../rules";
import { nextId, publicCode, store } from "../store";
import { charge, findOrCreateParticipante } from "./publico";
import { applyComboStatus, comboChoice, toCombo } from "./vendas";

/** À venda só com todos os desafios publicados e abertos: o combo é tudo ou nada. */
const isOnSale = (combo: MockCombo) =>
  combo.ativo &&
  combo.desafioIds.every((id) => {
    const desafio = desafioById(id);
    return desafio.publicado && toDesafioResumo(desafio).inscricoesAbertas;
  });

function toComboPublico(combo: MockCombo): ComboPublico {
  const { id, nome, precoCentavos, precoSeparadoCentavos, economiaCentavos } = toCombo(combo);
  return {
    id,
    nome,
    precoCentavos,
    precoSeparadoCentavos,
    economiaCentavos,
    desafios: combo.desafioIds
      .map(desafioById)
      .sort((a, b) => a.inicio.localeCompare(b.inicio))
      .map((desafio) => ({
        id: desafio.id,
        slug: desafio.slug,
        nome: desafio.nome,
        capa: { ilustracao: desafio.ilustracao, url: null },
        inicio: desafio.inicio,
        fim: desafio.fim,
        metasMetros: desafio.metasMetros,
        modalidades: desafio.modalidades,
        formasEntrega: desafio.formasEntrega,
      })),
  };
}

function toCompraPublica(compra: MockCompraCombo): CompraComboPublica {
  return {
    codigo: compra.codigo,
    status: compra.status,
    primeiroNome: participanteById(compra.participanteId).nome.split(" ")[0]!,
    comboNome: compra.comboNome,
    itens: compra.desafioIds.map((id) => {
      const { nome, slug, ilustracao } = desafioById(id);
      const { metaMetros, modalidade } = comboChoice(compra, id);
      return { desafio: { nome, slug, capa: { ilustracao, url: null } }, metaMetros, modalidade };
    }),
    valorCentavos: compra.valorCentavos,
    cobranca: compra.status === "aguardando_pagamento" ? compra.cobranca : null,
  };
}

function compraByCode(codigo: string): MockCompraCombo {
  const compra = store().comprasCombo.find((item) => item.codigo === codigo);
  if (!compra) throw notFound("Compra");
  return compra;
}

function assertChoices(combo: MockCombo, itens: ComprarComboRequest["itens"]) {
  const chosen = new Set(itens.map((item) => item.desafioId));
  const isComplete = itens.length === combo.desafioIds.length && combo.desafioIds.every((id) => chosen.has(id));
  if (!isComplete) throw ruleError("COMBO_INCOMPLETO", "Escolha a meta de todos os desafios do combo.");
  for (const item of itens) {
    const desafio = desafioById(item.desafioId);
    if (
      !desafio.metasMetros.includes(item.metaMetros) ||
      !desafio.modalidades.includes(item.modalidade) ||
      !desafio.formasEntrega.includes(item.formaEntrega)
    ) {
      throw ruleError("OPCAO_INDISPONIVEL", "Uma das opções não está disponível neste combo.");
    }
  }
}

/** Evita pagar duas vezes pelo mesmo desafio. */
function assertNotEnrolled(whatsapp: string, desafioIds: string[]) {
  const db = store();
  const person = db.participantes.find((item) => item.whatsapp === whatsapp);
  if (!person) return;
  const isEnrolled = db.inscricoes.some((item) => item.participanteId === person.id && desafioIds.includes(item.desafioId) && holdsSeat(item));
  const isBuying = db.comprasCombo.some(
    (item) => item.participanteId === person.id && item.status === "aguardando_pagamento" && item.desafioIds.some((id) => desafioIds.includes(id)),
  );
  if (isEnrolled || isBuying) throw conflict("Este WhatsApp já está em um dos desafios do combo. Consulte seu progresso.");
}

export const combosPublicoRoutes = [
  route("GET /combos", { auth: "publico" }, () => all(store().combos.filter(isOnSale).map(toComboPublico))),

  route("POST /combos/:id/compras", { auth: "publico", body: comprarComboRequestSchema, status: 201 }, ({ params, body }) => {
    const combo = store().combos.find((item) => item.id === params.id);
    if (!combo) throw notFound("Combo");
    if (!isOnSale(combo)) throw ruleError("COMBO_INDISPONIVEL", "Este combo não está mais à venda.");
    assertChoices(combo, body.itens);
    assertNotEnrolled(body.participante.whatsapp, combo.desafioIds);
    const participante = findOrCreateParticipante(body);
    const codigo = publicCode("CB");
    const compra: MockCompraCombo = {
      id: nextId("cmp"),
      codigo,
      participanteId: participante.id,
      comboId: combo.id,
      comboNome: combo.nome,
      desafioIds: [...combo.desafioIds],
      escolhas: Object.fromEntries(body.itens.map(({ desafioId, ...choice }) => [desafioId, choice])),
      valorCentavos: combo.precoCentavos,
      data: MOCK_TODAY,
      formaPagamento: body.formaPagamento,
      status: "aguardando_pagamento",
      cobranca: charge(body.formaPagamento, codigo),
    };
    store().comprasCombo.unshift(compra);
    return toCompraPublica(compra);
  }),

  route("GET /compras-combos/:codigo", { auth: "publico" }, ({ params }) => toCompraPublica(compraByCode(params.codigo!))),
];

/** Fora do contrato: faz o papel do webhook. */
export const simulacaoComboRoutes = [
  route("POST /simulacao/compras-combos/:codigo/pagamento", { auth: "publico" }, ({ params }) => {
    const compra = compraByCode(params.codigo!);
    if (compra.status === "aguardando_pagamento") {
      compra.status = "pago";
      applyComboStatus(compra);
    }
    return toCompraPublica(compra);
  }),
];
