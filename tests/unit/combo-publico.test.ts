import { beforeEach, expect, it } from "vitest";
import { resetStore, store } from "@/server/api/mocks/store";
import { adminToken, call } from "../support/mock-api";

beforeEach(resetStore);

const combo = () => store().combos.find((item) => item.id === "com_1")!;
const choices = [
  { metaMetros: 25_000, modalidade: "bicicleta", formaEntrega: "retirada" },
  { metaMetros: 50_000, modalidade: "corrida_caminhada", formaEntrega: "correios" },
];
const body = (whatsapp = "+5585955509801") => ({
  itens: combo().desafioIds.map((desafioId, index) => ({ desafioId, ...choices[index]! })),
  participante: { nome: "Teste Exemplo", whatsapp },
  endereco: { cep: "61700000", logradouro: "Rua Exemplo", numero: "1", complemento: null, bairro: "Centro", codigoIbge: "2301000" },
  formaPagamento: "pix",
  aceiteRegulamento: true,
  consentimentoMensagens: false,
});
const buy = (input: unknown = body(), key?: string) => call("POST /combos/com_1/compras", { body: input, key });
const created = (codigo: string) => {
  const compra = store().comprasCombo.find((item) => item.codigo === codigo)!;
  return store().inscricoes.filter((item) => item.compraComboId === compra.id);
};

it("cobra o preço do combo e não cria inscrição antes de pagar", async () => {
  const { status, json } = await buy();
  expect(status).toBe(201);
  expect(json).toMatchObject({ status: "aguardando_pagamento", valorCentavos: combo().precoCentavos });
  expect(JSON.stringify(json)).not.toContain("95550");
  expect(created(json.codigo)).toHaveLength(0);
});

it("pago, cria uma inscrição por desafio com as opções escolhidas, uma vez só", async () => {
  const { json } = await buy();
  await call(`POST /simulacao/compras-combos/${json.codigo}/pagamento`);
  await call(`POST /simulacao/compras-combos/${json.codigo}/pagamento`);
  const items = created(json.codigo);
  expect(items).toHaveLength(2);
  for (const item of body().itens) {
    const { desafioId, ...choice } = item;
    expect(items.find((inscricao) => inscricao.desafioId === desafioId)).toMatchObject({ ...choice, status: "pago" });
  }
});

it("não duplica com a mesma chave e recusa outra compra do mesmo WhatsApp", async () => {
  const first = await buy(body(), "k1");
  expect((await buy(body(), "k1")).json.codigo).toBe(first.json.codigo);
  expect((await buy(body(), "k2")).status).toBe(409);
});

it("recusa quem já está em um dos desafios", async () => {
  const enrolled = store().inscricoes.find((item) => item.status === "pago" && combo().desafioIds.includes(item.desafioId))!;
  const person = store().participantes.find((item) => item.id === enrolled.participanteId)!;
  expect((await buy(body(person.whatsapp))).status).toBe(409);
});

it("exige escolha válida para todos os desafios", async () => {
  const [first, second] = body().itens;
  expect((await buy({ ...body(), itens: [first, first] })).json.error.codigo).toBe("COMBO_INCOMPLETO");
  expect((await buy({ ...body(), itens: [first, { ...second!, metaMetros: 33_000 }] })).json.error.codigo).toBe("OPCAO_INDISPONIVEL");
});

it("sai de venda quando pausado ou com um desafio fechado", async () => {
  const ids = async () => (await call("GET /combos")).json.items.map((item: { id: string }) => item.id);
  expect(await ids()).toEqual(["com_1", "com_2"]);
  store().desafios.find((item) => item.id === "des_noite")!.inscricoesAbertas = false;
  expect(await ids()).toEqual(["com_1"]);
  combo().ativo = false;
  expect(await ids()).toEqual([]);
  expect((await buy()).json.error.codigo).toBe("COMBO_INDISPONIVEL");
});

it("compra pendente guarda uma vaga por desafio e devolve se for cancelada", async () => {
  const left = async () => (await call("GET /desafios/trilha-verde")).json.vagasRestantes;
  const before = await left();
  const { json } = await buy();
  expect(await left()).toBe(before - 1);
  await call(`POST /simulacao/compras-combos/${json.codigo}/pagamento`);
  expect(await left()).toBe(before - 1);
  const { id } = store().comprasCombo.find((item) => item.codigo === json.codigo)!;
  await call(`PATCH /admin/compras-combos/${id}/status`, { token: adminToken(), body: { status: "cancelado", statusEsperado: "pago" } });
  expect(await left()).toBe(before);
});
