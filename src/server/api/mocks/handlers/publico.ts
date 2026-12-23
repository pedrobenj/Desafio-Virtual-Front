import "server-only";
import {
  criarInscricaoRequestSchema,
} from "@/lib/validations/contract/inscricao.schema";
import { criarPedidoRequestSchema } from "@/lib/validations/contract/loja.schema";
import { filtroClassificacaoSchema } from "@/lib/validations/contract/resultado.schema";
import type { Cobranca, CriarInscricaoRequest } from "@/types/inscricao.interface";
import { mockInstant, MOCK_TODAY } from "../clock";
import type { MockInscricao, MockPedido } from "../entities.interface";
import { all, conflict, MockHttpError, notFound, paginate, parseQuery, route, ruleError } from "../http";
import { cityLabel, findCep, findMunicipio, MOCK_MUNICIPIOS } from "../municipios";
import { toDesafioDetalhe, toDesafioResumo, toInscricaoPublica } from "../presenters";
import { defaultCategory, desafioStatus, holdsSeat, medalStock, publicName, rankingOf } from "../rules";
import { nextId, publicCode, store } from "../store";

function publishedBySlug(slug: string) {
  const desafio = store().desafios.find((item) => item.slug === slug && item.publicado);
  if (!desafio) throw notFound("Desafio");
  return desafio;
}

function inscricaoByCode(codigo: string): MockInscricao {
  const inscricao = store().inscricoes.find((item) => item.codigo === codigo);
  if (!inscricao) throw notFound("Código de inscrição");
  return inscricao;
}

function pedidoByCode(codigo: string): MockPedido {
  const pedido = store().pedidos.find((item) => item.codigo === codigo);
  if (!pedido) throw notFound("Pedido");
  return pedido;
}

export function charge(forma: Cobranca["forma"], codigo: string): Cobranca {
  return forma === "pix"
    ? { forma, pix: { copiaECola: `PIX-DE-EXEMPLO-${codigo}-NAO-PAGUE`, expiraEm: mockInstant(30) }, urlCheckout: null }
    : { forma, pix: null, urlCheckout: null };
}

/** Sem código de confirmação, o cadastro que já existe não é alterado. */
export function findOrCreateParticipante({ participante, endereco }: Pick<CriarInscricaoRequest, "participante" | "endereco">) {
  const municipio = findMunicipio(endereco.codigoIbge);
  if (!municipio) throw ruleError("MUNICIPIO_INVALIDO", "Escolha a cidade na lista.");
  const db = store();
  const existing = db.participantes.find((item) => item.whatsapp === participante.whatsapp);
  if (existing) return existing;
  const created = {
    id: nextId("par"),
    nome: participante.nome,
    whatsapp: participante.whatsapp,
    cep: endereco.cep,
    cidade: cityLabel(municipio),
    codigoIbge: municipio.codigoIbge,
  };
  db.participantes.push(created);
  return created;
}

const toPedidoPublico = (pedido: MockPedido) => ({
  codigo: pedido.codigo,
  status: pedido.status,
  totalCentavos: pedido.totalCentavos,
  cobranca: pedido.status === "aguardando" ? pedido.cobranca : null,
});

/** Estoque de produto e medalha é conferido aqui e baixado quando o pedido é pago. */
function vitrine() {
  const db = store();
  const medalhas = db.desafios
    .filter((desafio) => desafio.medalha.vendaAvulsa)
    .map((desafio) => ({
      id: `med_${desafio.id}`,
      tipo: "medalha" as const,
      nome: desafio.nome.replace("Desafio", "Medalha"),
      ilustracao: desafio.ilustracao,
      precoCentavos: desafio.medalha.precoCentavos,
      disponiveis: medalStock(desafio).livres,
    }));
  const produtos = db.produtos
    .filter((produto) => produto.ativo)
    .map((produto) => ({
      id: produto.id,
      tipo: "produto" as const,
      nome: produto.nome,
      ilustracao: produto.ilustracao,
      precoCentavos: produto.precoCentavos,
      disponiveis: produto.estoque,
    }));
  return [...medalhas, ...produtos];
}

export function takeStock(pedido: MockPedido) {
  const db = store();
  const items = pedido.itens.map((item) => {
    const produto = db.produtos.find((candidate) => candidate.id === item.produtoId);
    const desafio = db.desafios.find((candidate) => `med_${candidate.id}` === item.produtoId);
    const available = produto?.estoque ?? (desafio ? medalStock(desafio).livres : 0);
    if (available < item.quantidade) {
      throw ruleError("ESTOQUE_INSUFICIENTE", "Estoque insuficiente para este pedido.");
    }
    return { produto, desafio, quantidade: item.quantidade };
  });
  for (const { produto, desafio, quantidade } of items) {
    if (produto) produto.estoque -= quantidade;
    if (desafio) desafio.medalha.produzidas -= quantidade;
  }
}

export const publicoRoutes = [
  route("GET /organizador", { auth: "publico" }, () => ({
    nome: "Desafio Virtual",
    assinatura: "Correr e Viver",
  })),

  route("GET /desafios", { auth: "publico" }, () =>
    all(
      store()
        .desafios.filter((desafio) => desafio.publicado && desafioStatus(desafio) !== "finalizado")
        .sort((a, b) => a.inicio.localeCompare(b.inicio))
        .map(toDesafioResumo),
    ),
  ),

  route("GET /desafios/:slug", { auth: "publico" }, ({ params }) =>
    toDesafioDetalhe(publishedBySlug(params.slug!)),
  ),

  route("GET /desafios/:slug/ranking", { auth: "publico" }, ({ params, query }) => {
    const desafio = publishedBySlug(params.slug!);
    if (!desafio.regras.rankingPublico) {
      throw new MockHttpError(404, "RANKING_FECHADO", "O ranking deste desafio não é público.");
    }
    const filter = parseQuery(filtroClassificacaoSchema, query);
    const category = defaultCategory(desafio);
    const metaMetros = filter.metaMetros ?? category.metaMetros;
    const modalidade = filter.modalidade ?? category.modalidade;
    const entries = rankingOf(desafio.id, metaMetros, modalidade).map((entry) => ({
      posicao: entry.posicao,
      nome: publicName(entry.participante.nome),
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

  route("GET /ceps/:cep", { auth: "publico" }, ({ params }) => {
    const endereco = findCep(params.cep!);
    if (!endereco) throw new MockHttpError(404, "CEP_NAO_ENCONTRADO", "Não achamos este CEP.");
    return endereco;
  }),

  route("GET /municipios", { auth: "publico" }, ({ query }) =>
    all(MOCK_MUNICIPIOS.filter((municipio) => municipio.uf === query.uf)),
  ),

  route(
    "POST /inscricoes",
    { auth: "publico", body: criarInscricaoRequestSchema, status: 201 },
    ({ body }) => {
      const db = store();
      const desafio = publishedBySlug(body.desafioSlug);
      const resumo = toDesafioResumo(desafio);
      if (!resumo.inscricoesAbertas) {
        throw ruleError("INSCRICOES_ENCERRADAS", "As inscrições deste desafio estão fechadas.");
      }
      if (
        !desafio.metasMetros.includes(body.metaMetros) ||
        !desafio.modalidades.includes(body.modalidade) ||
        !desafio.formasEntrega.includes(body.formaEntrega)
      ) {
        throw ruleError("OPCAO_INDISPONIVEL", "Esta opção não está disponível neste desafio.");
      }
      const participante = findOrCreateParticipante(body);
      if (db.inscricoes.some((item) => item.participanteId === participante.id && item.desafioId === desafio.id && holdsSeat(item))) {
        throw conflict("Este WhatsApp já tem inscrição neste desafio. Consulte seu progresso.");
      }
      const codigo = publicCode("CV");
      const inscricao: MockInscricao = {
        id: nextId("ins"),
        codigo,
        participanteId: participante.id,
        desafioId: desafio.id,
        metaMetros: body.metaMetros,
        modalidade: body.modalidade,
        status: "aguardando_pagamento",
        data: MOCK_TODAY,
        valorCentavos: desafio.precoCentavos,
        formaPagamento: body.formaPagamento,
        formaEntrega: body.formaEntrega,
        entregaStatus: "pendente",
        compraComboId: null,
        cobranca: charge(body.formaPagamento, codigo),
      };
      db.inscricoes.unshift(inscricao);
      return toInscricaoPublica(inscricao);
    },
  ),

  route("GET /inscricoes/:codigo", { auth: "publico" }, ({ params }) =>
    toInscricaoPublica(inscricaoByCode(params.codigo!)),
  ),

  route("GET /loja/produtos", { auth: "publico" }, () => all(vitrine())),

  route(
    "POST /loja/pedidos",
    { auth: "publico", body: criarPedidoRequestSchema, status: 201 },
    ({ body }) => {
      const products = vitrine();
      const municipio = findMunicipio(body.endereco.codigoIbge);
      if (!municipio) throw ruleError("MUNICIPIO_INVALIDO", "Escolha a cidade na lista.");
      const itens = body.itens.map(({ produtoId, quantidade }) => {
        const produto = products.find((item) => item.id === produtoId);
        if (!produto || produto.disponiveis < quantidade) {
          throw ruleError("ESTOQUE_INSUFICIENTE", "Um dos itens acabou. Revise o pedido.");
        }
        return { produtoId, nome: produto.nome, quantidade, total: produto.precoCentavos * quantidade };
      });
      const codigo = publicCode("PD");
      const pedido: MockPedido = {
        id: nextId("ped"),
        codigo,
        participanteNome: body.participante.nome,
        cidade: cityLabel(municipio),
        data: MOCK_TODAY,
        itens: itens.map(({ produtoId, nome, quantidade }) => ({ produtoId, nome, quantidade })),
        totalCentavos: itens.reduce((sum, item) => sum + item.total, 0),
        formaPagamento: body.formaPagamento,
        status: "aguardando",
        cobranca: charge(body.formaPagamento, codigo),
      };
      store().pedidos.unshift(pedido);
      return toPedidoPublico(pedido);
    },
  ),

  route("GET /loja/pedidos/:codigo", { auth: "publico" }, ({ params }) =>
    toPedidoPublico(pedidoByCode(params.codigo!)),
  ),
];

/** Fora do contrato: faz o papel do webhook do provedor para testar o fluxo sem pagar. */
export const simulacaoRoutes = [
  route("POST /simulacao/inscricoes/:codigo/pagamento", { auth: "publico" }, ({ params }) => {
    const inscricao = inscricaoByCode(params.codigo!);
    if (inscricao.status === "aguardando_pagamento") inscricao.status = "pago";
    return toInscricaoPublica(inscricao);
  }),
  route("POST /simulacao/pedidos/:codigo/pagamento", { auth: "publico" }, ({ params }) => {
    const pedido = pedidoByCode(params.codigo!);
    if (pedido.status === "aguardando") {
      takeStock(pedido);
      pedido.status = "pago";
    }
    return toPedidoPublico(pedido);
  }),
];
