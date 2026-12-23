import "server-only";
import {
  filtroPedidosSchema,
  mudarStatusPedidoRequestSchema,
  mudarStatusPedidosRequestSchema,
  salvarProdutoRequestSchema,
} from "@/lib/validations/contract/loja.schema";
import {
  editarMedalhaRequestSchema,
  filtroComprasComboSchema,
  mudarStatusCompraRequestSchema,
  salvarComboRequestSchema,
} from "@/lib/validations/contract/venda.schema";
import { PEDIDO_FLOW, type PedidoStatus } from "@/enums/pedido-status.enum";
import { regiaoOf } from "@/lib/utils/uf";
import type { FiltroPedidos } from "@/types/loja.interface";
import type { FiltroComprasCombo } from "@/types/venda.interface";
import type { MockCombo, MockCompraCombo, MockDesafio, MockPedido, MockProduto } from "../entities.interface";
import { all, applyBatch, conflict, notFound, paginate, parseQuery, route, ruleError } from "../http";
import { desafioById, desafioStatus, findOrThrow, holdsSeat, isMedalLow, isProductLow, isUnpaidFor, medalStock, participanteById } from "../rules";
import { nextId, publicCode, store } from "../store";
import { takeStock } from "./publico";

const toMedalha = (desafio: MockDesafio) => ({
  desafioId: desafio.id,
  nome: desafio.nome.replace("Desafio", "Medalha"),
  ilustracao: desafio.ilustracao,
  ...desafio.medalha,
  ...medalStock(desafio),
  estoqueBaixo: isMedalLow(desafio),
});

const toProduto = (produto: MockProduto) => ({ ...produto, estoqueBaixo: isProductLow(produto) });

const separatePrice = (desafioIds: string[]) =>
  desafioIds.reduce((sum, id) => sum + desafioById(id).precoCentavos, 0);

export function toCombo(combo: MockCombo) {
  const precoSeparadoCentavos = separatePrice(combo.desafioIds);
  return {
    id: combo.id,
    nome: combo.nome,
    desafios: combo.desafioIds.map((id) => {
      const desafio = desafioById(id);
      return { id, nome: desafio.nome, ilustracao: desafio.ilustracao };
    }),
    precoCentavos: combo.precoCentavos,
    precoSeparadoCentavos,
    economiaCentavos: Math.max(0, precoSeparadoCentavos - combo.precoCentavos),
    vendasPagas: store().comprasCombo.filter((item) => item.comboId === combo.id && item.status === "pago").length,
    ativo: combo.ativo,
  };
}

function assertComboPrice(desafioIds: string[], precoCentavos: number) {
  if (precoCentavos >= separatePrice(desafioIds)) {
    throw ruleError("COMBO_SEM_DESCONTO", "O combo precisa custar menos que os desafios separados.");
  }
}

function assertProductStock({ ativo, estoque }: { ativo: boolean; estoque: number }) {
  if (ativo && estoque === 0) throw ruleError("SEM_ESTOQUE", "Informe o estoque antes de vender.");
}

const toCompra = ({ participanteId, desafioIds, comboId: _combo, escolhas: _escolhas, cobranca: _cobranca, ...compra }: MockCompraCombo) => {
  const { nome, whatsapp } = participanteById(participanteId);
  return { ...compra, participante: { nome, whatsapp }, quantidadeDesafios: desafioIds.length };
};

export const comboChoice = (compra: MockCompraCombo, desafioId: string): MockCompraCombo["escolhas"][string] =>
  compra.escolhas[desafioId] ?? { metaMetros: 100_000, modalidade: "corrida_caminhada", formaEntrega: "correios" };

/** Combo pago cria todas as inscrições; ao deixar de ser pago, só as dele são canceladas. */
export function applyComboStatus(compra: MockCompraCombo) {
  const db = store();
  const own = db.inscricoes.filter((item) => item.compraComboId === compra.id);
  if (compra.status !== "pago") {
    for (const item of own) item.status = compra.status === "reembolsado" ? "reembolsado" : "cancelado";
    return;
  }
  for (const desafioId of compra.desafioIds) {
    const existing = own.find((item) => item.desafioId === desafioId);
    if (existing) {
      existing.status = "pago";
      continue;
    }
    const enrolled = db.inscricoes.find(
      (item) => item.participanteId === compra.participanteId && item.desafioId === desafioId && holdsSeat(item),
    );
    // Inscrição que esperava pagamento passa a ser paga pelo combo, sem contar a receita duas vezes.
    if (enrolled?.status === "aguardando_pagamento") {
      Object.assign(enrolled, { status: "pago", valorCentavos: 0, formaPagamento: compra.formaPagamento, compraComboId: compra.id, cobranca: null });
    }
    if (enrolled) continue;
    db.inscricoes.unshift({
      id: nextId("ins"),
      codigo: publicCode("CV"),
      participanteId: compra.participanteId,
      desafioId,
      ...comboChoice(compra, desafioId),
      status: "pago",
      data: compra.data,
      valorCentavos: 0,
      formaPagamento: compra.formaPagamento,
      entregaStatus: "pendente",
      compraComboId: compra.id,
      cobranca: null,
    });
  }
}

export function payments() {
  const db = store();
  return [
    ...db.inscricoes
      .filter((item) => item.status === "pago" && !item.compraComboId)
      .map((item) => ({ data: item.data, valor: item.valorCentavos, origem: "inscricoes" as const, forma: item.formaPagamento ?? "pix", desafioId: item.desafioId })),
    ...db.comprasCombo
      .filter((item) => item.status === "pago")
      .map((item) => ({ data: item.data, valor: item.valorCentavos, origem: "combos" as const, forma: item.formaPagamento, desafioId: null })),
    ...db.pedidos
      .filter((item) => item.status !== "aguardando" && item.status !== "cancelado")
      .map((item) => ({ data: item.data, valor: item.totalCentavos, origem: "loja" as const, forma: item.formaPagamento, desafioId: null })),
  ];
}

function placeOf({ cidade: label }: Pick<MockPedido, "cidade">) {
  const [cidade = "", uf = ""] = label.split(", ");
  return { cidade, uf };
}

const toPedido = ({ formaPagamento: _forma, cobranca: _cobranca, itens, ...pedido }: MockPedido) => ({
  ...pedido,
  ...placeOf(pedido),
  itens: itens.map(({ nome, quantidade }) => ({ nome, quantidade })),
});

const unitsOf = (pedido: MockPedido) => pedido.itens.reduce((sum, item) => sum + item.quantidade, 0);
const sumBy = <T>(items: T[], read: (item: T) => number) => items.reduce((sum, item) => sum + read(item), 0);

export function listPedidos(filter: FiltroPedidos) {
  const inScope = store().pedidos.filter(
    (item) =>
      (!filter.produtoId || item.itens.some(({ produtoId }) => produtoId === filter.produtoId)) &&
      (!filter.de || item.data >= filter.de) &&
      (!filter.ate || item.data <= filter.ate) &&
      (!filter.regiao || regiaoOf(placeOf(item).uf) === filter.regiao),
  );
  const matchesStatus = (item: MockPedido) =>
    (!filter.status || item.status === filter.status) &&
    (!filter.semPagarDias || (item.status === "aguardando" && isUnpaidFor(item.data, filter.semPagarDias)));
  const inState = inScope.filter((item) => !filter.uf || placeOf(item).uf === filter.uf);
  const inPlace = inState.filter((item) => !filter.cidade || placeOf(item).cidade === filter.cidade);
  return { inScope: inScope.filter(matchesStatus), inState, inPlace, items: inPlace.filter(matchesStatus) };
}

function summarizeOrders(filter: FiltroPedidos) {
  const { inScope, inPlace, items } = listPedidos(filter);
  const isValid = (item: MockPedido) => item.status !== "cancelado";
  const byState = Map.groupBy(inScope.filter((item) => isValid(item) && regiaoOf(placeOf(item).uf)), (item) => placeOf(item).uf);
  const toPick = inPlace
    .filter((item) => item.status === "pago")
    .flatMap((item) => item.itens)
    .filter((item) => !filter.produtoId || item.produtoId === filter.produtoId);
  return {
    pedidos: items.length,
    itens: sumBy(items.filter(isValid), unitsOf),
    totalCentavos: sumBy(items.filter(isValid), (item) => item.totalCentavos),
    porUf: [...byState]
      .map(([uf, orders]) => ({ uf, pedidos: orders.length, itens: sumBy(orders, unitsOf), totalCentavos: sumBy(orders, (item) => item.totalCentavos) }))
      .sort((a, b) => b.pedidos - a.pedidos || b.totalCentavos - a.totalCentavos || a.uf.localeCompare(b.uf)),
    separacao: [...Map.groupBy(toPick, (item) => item.produtoId)]
      .map(([produtoId, group]) => ({ produtoId, nome: group[0]!.nome, quantidade: sumBy(group, (item) => item.quantidade) }))
      .sort((a, b) => b.quantidade - a.quantidade),
  };
}

export function listComprasCombo({ status, semPagarDias }: FiltroComprasCombo) {
  return store().comprasCombo.filter((item) => {
    if (status && item.status !== status) return false;
    if (!semPagarDias) return true;
    const isWaiting = item.status === "aguardando_pagamento" && isUnpaidFor(item.data, semPagarDias);
    // Com um desafio já encerrado, o combo não pode mais ser entregue inteiro.
    return isWaiting && item.desafioIds.every((id) => desafioStatus(desafioById(id)) !== "finalizado");
  });
}

function advanceOrder(id: string, status: PedidoStatus, expected: PedidoStatus): MockPedido {
  const pedido = findOrThrow(store().pedidos, id, "Pedido");
  if (pedido.status !== expected) throw conflict();
  const flow: readonly string[] = PEDIDO_FLOW;
  const isNext = flow.indexOf(status) === flow.indexOf(pedido.status) + 1;
  if (!isNext) throw ruleError("TRANSICAO_INVALIDA", "O pedido não pode ir para essa etapa.");
  if (status === "pago") takeStock(pedido);
  pedido.status = status;
  return pedido;
}

export const vendasRoutes = [
  route("GET /admin/medalhas", { auth: "admin" }, () => {
    const items = store().desafios.map(toMedalha);
    return {
      ...all(items),
      resumo: {
        produzidas: items.reduce((sum, item) => sum + item.produzidas, 0),
        reservadas: items.reduce((sum, item) => sum + item.reservadas, 0),
      },
    };
  }),
  route(
    "PATCH /admin/medalhas/:desafioId",
    { auth: "admin", body: editarMedalhaRequestSchema },
    ({ params, body }) => {
      const desafio = desafioById(params.desafioId!);
      const next = { ...desafio.medalha, ...body };
      const { reservadas } = medalStock(desafio);
      if (body.vendaAvulsa && next.produzidas <= reservadas) {
        throw ruleError("SEM_MEDALHA_LIVRE", "Sem medalhas livres para vender.");
      }
      if (next.produzidas <= reservadas) next.vendaAvulsa = false;
      desafio.medalha = next;
      return toMedalha(desafio);
    },
  ),

  route("GET /admin/combos", { auth: "admin" }, () => all(store().combos.map(toCombo))),
  route("POST /admin/combos", { auth: "admin", body: salvarComboRequestSchema, status: 201 }, ({ body }) => {
    assertComboPrice(body.desafioIds, body.precoCentavos);
    const combo = { id: nextId("com"), ...body };
    store().combos.unshift(combo);
    return toCombo(combo);
  }),
  route("PUT /admin/combos/:id", { auth: "admin", body: salvarComboRequestSchema }, ({ params, body }) => {
    const combo = findOrThrow(store().combos, params.id!, "Combo");
    assertComboPrice(body.desafioIds, body.precoCentavos);
    return toCombo(Object.assign(combo, body));
  }),
  route("DELETE /admin/combos/:id", { auth: "admin", status: 204 }, ({ params }) => {
    const db = store();
    if (!db.combos.some((item) => item.id === params.id)) throw notFound("Combo");
    db.combos = db.combos.filter((item) => item.id !== params.id);
    return null;
  }),

  route("GET /admin/compras-combos", { auth: "admin" }, ({ query }) => {
    const items = listComprasCombo(parseQuery(filtroComprasComboSchema, query));
    return {
      ...all(items.map(toCompra)),
      resumo: {
        compras: items.length,
        recebidoCentavos: items.filter((item) => item.status === "pago").reduce((sum, item) => sum + item.valorCentavos, 0),
      },
    };
  }),
  route(
    "PATCH /admin/compras-combos/:id/status",
    { auth: "admin", body: mudarStatusCompraRequestSchema },
    ({ params, body }) => {
      const compra = findOrThrow(store().comprasCombo, params.id!, "Registro de compra");
      if (compra.status !== body.statusEsperado) throw conflict();
      compra.status = body.status;
      applyComboStatus(compra);
      return toCompra(compra);
    },
  ),

  route("GET /admin/faturamento", { auth: "admin" }, ({ query }) => {
    const db = store();
    const everything = payments();
    const mes = query.mes ?? null;
    const selected = everything.filter((item) => !mes || item.data.startsWith(mes));
    const sum = (items: typeof everything) => items.reduce((total, item) => total + item.valor, 0);
    const totalCentavos = sum(selected);
    const months = [...new Set(everything.map((item) => item.data.slice(0, 7)))].sort();
    const waiting = db.inscricoes.filter((item) => item.status === "aguardando_pagamento");
    return {
      mes,
      totalCentavos,
      pagamentos: selected.length,
      mediaCentavos: selected.length ? Math.round(totalCentavos / selected.length) : 0,
      porMes: months.map((month) => ({
        mes: month,
        totalCentavos: sum(everything.filter((item) => item.data.startsWith(month))),
      })),
      porOrigem: (["inscricoes", "combos", "loja"] as const).map((origem) => ({
        origem,
        totalCentavos: sum(selected.filter((item) => item.origem === origem)),
      })),
      porForma: (["pix", "cartao"] as const).map((forma) => ({
        forma,
        totalCentavos: sum(selected.filter((item) => item.forma === forma)),
      })),
      porDesafio: db.desafios
        .map((desafio) => {
          const items = selected.filter((item) => item.desafioId === desafio.id);
          return { desafioId: desafio.id, nome: desafio.nome, inscricoes: items.length, totalCentavos: sum(items) };
        })
        .filter((item) => item.inscricoes > 0),
      aguardando: {
        inscricoes: waiting.length,
        totalCentavos: waiting.reduce((total, item) => total + item.valorCentavos, 0),
      },
    };
  }),

  route("GET /admin/produtos", { auth: "admin" }, () => all(store().produtos.map(toProduto))),
  route("POST /admin/produtos", { auth: "admin", body: salvarProdutoRequestSchema, status: 201 }, ({ body }) => {
    assertProductStock(body);
    const produto = { id: nextId("pro"), ilustracao: "caixa" as const, ...body };
    store().produtos.push(produto);
    return toProduto(produto);
  }),
  route("PUT /admin/produtos/:id", { auth: "admin", body: salvarProdutoRequestSchema }, ({ params, body }) => {
    const produto = findOrThrow(store().produtos, params.id!, "Produto");
    assertProductStock(body);
    return toProduto(Object.assign(produto, body));
  }),
  route("GET /admin/pedidos", { auth: "admin" }, ({ query }) => {
    const filter = parseQuery(filtroPedidosSchema, query);
    const { inState, items } = listPedidos(filter);
    // Produtos já vendidos, mesmo que tenham saído da loja.
    const sold = new Map(store().pedidos.flatMap((pedido) => pedido.itens.map((item) => [item.produtoId, item.nome] as const)));
    return {
      ...paginate(items.map(toPedido), filter.cursor, 24),
      cidades: [...new Set(inState.map((item) => placeOf(item).cidade))].sort((a, b) => a.localeCompare(b, "pt-BR")),
      produtos: [...sold].map(([id, nome]) => ({ id, nome })).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")),
      resumo: summarizeOrders(filter),
    };
  }),
  route(
    "PATCH /admin/pedidos/:id/status",
    { auth: "admin", body: mudarStatusPedidoRequestSchema },
    ({ params, body }) => {
      return toPedido(advanceOrder(params.id!, body.status, body.statusEsperado));
    },
  ),
  route("PATCH /admin/pedidos/status", { auth: "admin", body: mudarStatusPedidosRequestSchema }, ({ body }) =>
    applyBatch(body.ids, (id) => advanceOrder(id, body.status, body.statusEsperado)),
  ),
];
