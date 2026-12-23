import { beforeEach, describe, expect, it } from "vitest";
import { neutralizeCell } from "@/server/api/mocks/handlers/exportacoes";
import { medalStock } from "@/server/api/mocks/rules";
import { resetStore, store } from "@/server/api/mocks/store";
import { adminToken, call, currentDesafio } from "../support/mock-api";

beforeEach(resetStore);

const inscricaoBody = {
  desafioSlug: "cidade-noturna",
  metaMetros: 25_000,
  modalidade: "corrida_caminhada",
  participante: { nome: "Teste Exemplo", whatsapp: "+5585955509901" },
  endereco: { cep: "61700000", logradouro: "Rua Exemplo", numero: "1", complemento: null, bairro: "Centro", codigoIbge: "2301000" },
  formaEntrega: "correios",
  formaPagamento: "pix",
  aceiteRegulamento: true,
  consentimentoMensagens: false,
};

describe("inscrição", () => {
  it("nasce aguardando pagamento, sem expor contato", async () => {
    const { status, json } = await call("POST /inscricoes", { body: inscricaoBody });
    expect(status).toBe(201);
    expect(json.status).toBe("aguardando_pagamento");
    expect(json.cobranca.pix.copiaECola).toBeTruthy();
    expect(JSON.stringify(json)).not.toContain("95550");
  });

  it("não duplica com a mesma chave e recusa o mesmo WhatsApp no desafio", async () => {
    const first = await call("POST /inscricoes", { body: inscricaoBody, key: "k1" });
    const repeated = await call("POST /inscricoes", { body: inscricaoBody, key: "k1" });
    const other = await call("POST /inscricoes", { body: inscricaoBody, key: "k2" });
    expect(repeated.json.codigo).toBe(first.json.codigo);
    expect(other.status).toBe(409);
  });

  it("exige o aceite do regulamento", async () => {
    const { status } = await call("POST /inscricoes", { body: { ...inscricaoBody, aceiteRegulamento: false } });
    expect(status).toBe(400);
  });
});

describe("consulta por WhatsApp", () => {
  it("responde igual para número inexistente", async () => {
    const known = await call("POST /consultas", { body: { whatsapp: "+5585955500142" } });
    const unknown = await call("POST /consultas", { body: { whatsapp: "+5585955509999" } });
    expect(unknown.status).toBe(known.status);
    expect(Object.keys(unknown.json)).toEqual(Object.keys(known.json));
  });
});

describe("admin", () => {
  it("recusa sem sessão", async () => expect((await call("GET /admin/inscricoes")).status).toBe(401));

  it("não sobrescreve status que outra pessoa mudou", async () => {
    const token = adminToken();
    const inscricao = store().inscricoes.find((item) => item.status === "pago")!;
    const change = (status: string, statusEsperado: string) =>
      call(`PATCH /admin/inscricoes/${inscricao.id}/status`, { token, body: { status, statusEsperado } });
    expect((await change("cortesia", "pago")).status).toBe(200);
    expect((await change("cancelado", "pago")).status).toBe(409);
  });

  it("exige motivo ao lançar km", async () => {
    const inscricao = store().inscricoes.find((item) => item.status === "pago")!;
    const { status } = await call(`POST /admin/inscricoes/${inscricao.id}/registros`, {
      token: adminToken(),
      body: { data: "2026-12-22", distanciaMetros: 1_000, observacao: null, motivo: "" },
    });
    expect(status).toBe(400);
  });

  it("combo pago cria todas as inscrições", async () => {
    const compra = store().comprasCombo.find((item) => item.status === "aguardando_pagamento")!;
    await call(`PATCH /admin/compras-combos/${compra.id}/status`, { token: adminToken(), body: { status: "pago", statusEsperado: "aguardando_pagamento" } });
    for (const desafioId of compra.desafioIds) {
      expect(store().inscricoes.some((item) => item.participanteId === compra.participanteId && item.desafioId === desafioId && item.status === "pago")).toBe(true);
    }
  });

  it("medalha livre é produzida menos reservada, sem ficar negativa", () => {
    const desafio = currentDesafio();
    desafio.medalha.produzidas = 0;
    expect(medalStock(desafio)).toMatchObject({ livres: 0, faltam: medalStock(desafio).reservadas });
  });
});

it.each(["=1+1", "+55", "-3", "@cmd"])("neutraliza a célula %s na planilha", (value) => {
  expect(neutralizeCell(value)).not.toMatch(/^"?[=+\-@]/);
});
