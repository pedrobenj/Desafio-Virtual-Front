import { beforeEach, describe, expect, it } from "vitest";
import { estadoOptions, regiaoOf } from "@/lib/utils/uf";
import { mockFetch } from "@/server/api/mocks/router";
import { resetStore, store } from "@/server/api/mocks/store";
import type { PedidosAdmin } from "@/types/loja.interface";
import type { Entregas } from "@/types/resultado.interface";
import { adminToken, call, currentDesafio } from "../support/mock-api";

beforeEach(resetStore);

const get = async (path: string) => call(`GET /admin/${path}`, { token: adminToken() });
const pedidos = async (query = "") => (await get(`pedidos?${query}`)).json as PedidosAdmin;
const entregas = async (query = "") => (await get(`entregas?${query}`)).json as Entregas;

async function exportCsv(body: object) {
  const response = await mockFetch(new URL("http://api.exemplo.test/api/v1/admin/exportacoes"), {
    method: "POST",
    headers: { Authorization: `Bearer ${adminToken()}` },
    body: JSON.stringify({ formato: "csv", ...body }),
  });
  return (await response.text()).trim().split("\r\n").slice(1);
}

describe("estados", () => {
  it("são 27, cada um em uma região", () => {
    expect(estadoOptions()).toHaveLength(27);
    expect(estadoOptions("sul").map((item) => item.value)).toEqual(["PR", "RS", "SC"]);
    const sizes = (["norte", "nordeste", "centro_oeste", "sudeste", "sul"] as const).map((regiao) => estadoOptions(regiao).length);
    expect(sizes).toEqual([7, 9, 4, 4, 3]);
  });
});

describe("filtros dos pedidos", () => {
  it("região e estado mostram só o lugar escolhido", async () => {
    const south = await pedidos("regiao=sul");
    expect(south.items.length).toBeGreaterThan(0);
    expect(south.items.every((item) => regiaoOf(item.uf) === "sul")).toBe(true);
    const state = await pedidos("uf=PR");
    expect(state.items.length).toBeGreaterThan(0);
    expect(new Set(state.items.map((item) => item.uf))).toEqual(new Set(["PR"]));
    expect(state.cidades).toEqual(["Curitiba"]);
  });

  it("período inclui o primeiro e o último dia", async () => {
    const dates = (await pedidos("de=2026-12-15&ate=2026-12-17")).items.map((item) => item.data);
    expect(dates).toContain("2026-12-15");
    expect(dates).toContain("2026-12-17");
    expect(dates.every((data) => data >= "2026-12-15" && data <= "2026-12-17")).toBe(true);
  });

  it("filtro inválido é recusado", async () => {
    expect((await get("pedidos?regiao=leste")).status).toBe(400);
  });

  it("resumo por estado fecha com o total e vem do maior para o menor", async () => {
    const { resumo } = await pedidos();
    const valid = store().pedidos.filter((item) => item.status !== "cancelado" && item.cidade.includes(", "));
    expect(resumo.porUf.reduce((sum, item) => sum + item.totalCentavos, 0)).toBe(valid.reduce((sum, item) => sum + item.totalCentavos, 0));
    const counts = resumo.porUf.map((item) => item.pedidos);
    expect(counts).toEqual([...counts].sort((a, b) => b - a));
  });

  it("escolher um estado não esconde os outros do resumo", async () => {
    expect((await pedidos("uf=PR")).resumo.porUf).toEqual((await pedidos()).resumo.porUf);
  });

  it("separação soma só pedidos pagos, mesmo com outra etapa escolhida", async () => {
    const units = store().pedidos.filter((item) => item.status === "pago").flatMap((item) => item.itens).reduce((sum, item) => sum + item.quantidade, 0);
    const picked = ({ resumo }: PedidosAdmin) => resumo.separacao.reduce((sum, item) => sum + item.quantidade, 0);
    expect(units).toBeGreaterThan(0);
    expect(picked(await pedidos())).toBe(units);
    expect(picked(await pedidos("status=entregue"))).toBe(units);
  });

  it("com produto escolhido, separa só as unidades dele", async () => {
    const order = store().pedidos.find((item) => item.status === "pago")!;
    order.itens = [
      { produtoId: "pro_1", nome: "Camiseta Correr e Viver", quantidade: 1 },
      { produtoId: "pro_2", nome: "Squeeze 600 ml", quantidade: 5 },
    ];
    expect((await pedidos("produtoId=pro_1")).resumo.separacao.map((item) => item.produtoId)).toEqual(["pro_1"]);
  });

  it("exporta só os pedidos filtrados", async () => {
    const rows = await exportCsv({ tipo: "pedidos", filtros: { regiao: "sudeste", status: "pago" } });
    expect(rows).toHaveLength((await pedidos("regiao=sudeste&status=pago")).resumo.pedidos);
    expect(rows.length).toBeGreaterThan(0);
  });
});

describe("filtros das entregas", () => {
  it("sem desafio, junta todos e diz de qual é cada medalha", async () => {
    const together = await entregas();
    const single = await entregas(`desafioId=${currentDesafio().id}`);
    expect(together.resumo.participantes).toBeGreaterThan(single.resumo.participantes);
    expect(new Set(together.items.map((item) => item.desafioNome)).size).toBeGreaterThan(1);
  });

  it("região filtra a lista, as cidades e o arquivo", async () => {
    const { items, cidades, resumo } = await entregas("regiao=norte");
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((item) => regiaoOf(item.uf) === "norte")).toBe(true);
    expect(cidades).toEqual(["Belém", "Manaus"]);
    expect(await exportCsv({ tipo: "entregas", filtros: { regiao: "norte" } })).toHaveLength(resumo.participantes);
  });
});
