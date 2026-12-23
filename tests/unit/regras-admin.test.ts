import { beforeEach, describe, expect, it } from "vitest";
import { desafioStatus, isActive, isCompleted } from "@/server/api/mocks/rules";
import { mockFetch } from "@/server/api/mocks/router";
import { resetStore, store } from "@/server/api/mocks/store";
import { adminToken, call, currentDesafio } from "../support/mock-api";

beforeEach(resetStore);

const admin = (definition: string, body?: unknown) => call(definition, { body, token: adminToken() });
const names = (json: { items: { nome: string }[] }) => json.items.map((item) => item.nome);
const finished = () => store().desafios.find((item) => desafioStatus(item) === "finalizado")!;

describe("patrocinadores", () => {
  const body = { nome: "Marca Nova", nivel: "apoio", siteUrl: "https://example.com/", logoArquivoId: null, ativo: true };

  it("criado no admin aparece no site, sem o campo interno", async () => {
    expect((await admin("POST /admin/patrocinadores", body)).status).toBe(201);
    const { json } = await call("GET /patrocinadores");
    expect(names(json)).toContain("Marca Nova");
    expect(json.items[0]).not.toHaveProperty("ativo");
  });

  it("escondido sai do site e continua no admin", async () => {
    await admin("PUT /admin/patrocinadores/pat_1", { ...body, nome: "Academia Exemplo", nivel: "principal", ativo: false });
    expect(names((await call("GET /patrocinadores")).json)).not.toContain("Academia Exemplo");
    expect(names((await admin("GET /admin/patrocinadores")).json)).toContain("Academia Exemplo");
  });

  it("sobe só dentro do próprio nível", async () => {
    const apoio = async () => (await admin("GET /admin/patrocinadores")).json.items.filter((item: { nivel: string }) => item.nivel === "apoio").map((item: { id: string }) => item.id);
    await admin("POST /admin/patrocinadores/pat_4/posicao", { direcao: "subir" });
    expect((await apoio()).slice(0, 2)).toEqual(["pat_4", "pat_3"]);
    await admin("POST /admin/patrocinadores/pat_4/posicao", { direcao: "subir" });
    expect((await apoio()).slice(0, 2)).toEqual(["pat_4", "pat_3"]);
  });

  it("recusa site sem https e exige login", async () => {
    expect((await admin("POST /admin/patrocinadores", { ...body, siteUrl: "javascript:alert(1)" })).status).toBe(400);
    expect((await admin("POST /admin/patrocinadores", { ...body, siteUrl: "http://example.com" })).status).toBe(400);
    expect((await call("POST /admin/patrocinadores", { body })).status).toBe(401);
  });
});

describe("sorteio", () => {
  it("sorteia só entre inscrições ativas e guarda o anterior", async () => {
    const path = `/admin/desafios/${currentDesafio().id}/sorteios`;
    const first = await admin(`POST ${path}`);
    const second = await admin(`POST ${path}`);
    const { json } = await admin(`GET ${path}`);
    expect(json.items.slice(0, 2).map((item: { id: string }) => item.id)).toEqual([second.json.id, first.json.id]);
    const eligible = store().inscricoes.filter((item) => item.desafioId === currentDesafio().id && isActive(item));
    expect(first.json.elegiveis).toBe(eligible.length);
    expect(eligible.map((item) => item.codigo)).toContain(first.json.ganhador.codigo);
  });
});

describe("premiação", () => {
  it("não publica nem entrega antes do fim", async () => {
    const path = `/admin/desafios/${currentDesafio().id}/premiacao`;
    const category = { metaMetros: 100_000, modalidade: "corrida_caminhada" };
    expect((await admin(`POST ${path}/publicacao`, category)).status).toBe(422);
    expect((await admin(`PATCH ${path}/1`, { ...category, entregue: true })).json.error.codigo).toBe("DESAFIO_NAO_TERMINOU");
  });

  it("publica uma vez depois do fim", async () => {
    const path = `/admin/desafios/${finished().id}/premiacao`;
    const { metaMetros, modalidade, podePublicar } = (await admin(`GET ${path}`)).json;
    expect(podePublicar).toBe(true);
    expect((await admin(`POST ${path}/publicacao`, { metaMetros, modalidade })).json.publicadaEm).toBeTruthy();
    expect((await admin(`POST ${path}/publicacao`, { metaMetros, modalidade })).status).toBe(422);
  });
});

describe("entregas, estoque e pedidos", () => {
  it("só envia medalha de quem concluiu", async () => {
    const running = store().inscricoes.find((item) => isActive(item) && !isCompleted(item) && item.entregaStatus === "pendente")!;
    const { json } = await admin(`PATCH /admin/entregas/${running.id}/status`, { status: "enviada", statusEsperado: "pendente" });
    expect(json.error.codigo).toBe("META_NAO_CONCLUIDA");
  });

  it("produto sem estoque não vai à venda", async () => {
    const { json } = await admin("POST /admin/produtos", { nome: "Boné", precoCentavos: 3000, estoque: 0, ativo: true });
    expect(json.error.codigo).toBe("SEM_ESTOQUE");
  });

  it("pedido não pula etapa", async () => {
    const pedido = store().pedidos.find((item) => item.status === "aguardando" || item.status === "pago")!;
    const { json } = await admin(`PATCH /admin/pedidos/${pedido.id}/status`, { status: "entregue", statusEsperado: pedido.status });
    expect(json.error.codigo).toBe("TRANSICAO_INVALIDA");
  });

  it("combo mais caro que os desafios separados é recusado", async () => {
    const desafioIds = store().desafios.slice(0, 2).map((item) => item.id);
    const { json } = await admin("POST /admin/combos", { nome: "Combo caro", desafioIds, precoCentavos: 9_999_999, ativo: true });
    expect(json.error.codigo).toBe("COMBO_SEM_DESCONTO");
  });
});

describe("exportação", () => {
  it("de inscrições respeita o desafio escolhido", async () => {
    const desafioId = currentDesafio().id;
    const response = await mockFetch(new URL("http://api.exemplo.test/api/v1/admin/exportacoes"), {
      method: "POST",
      headers: { Authorization: `Bearer ${adminToken()}` },
      body: JSON.stringify({ tipo: "inscricoes", formato: "csv", desafioId }),
    });
    const rows = (await response.text()).trim().split("\r\n");
    expect(rows.length - 1).toBe(store().inscricoes.filter((item) => item.desafioId === desafioId).length);
  });
});
