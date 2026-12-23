import { beforeEach, describe, expect, it } from "vitest";
import type { PendenciaTipo } from "@/enums/pendencia-tipo.enum";
import { DIAS_SEM_PAGAR } from "@/lib/utils/unpaid";
import { DIAS_PAGAMENTO_PARADO } from "@/server/api/mocks/rules";
import { resetStore, store } from "@/server/api/mocks/store";
import type { Pendencia } from "@/types/pendencia.interface";
import { adminToken, call } from "../support/mock-api";

beforeEach(resetStore);

const get = async (path: string) => (await call(`GET /admin/${path}`, { token: adminToken() })).json;
const pendencia = async (tipo: PendenciaTipo) => ((await get("pendencias")).items as Pendencia[]).find((item) => item.tipo === tipo)!;

describe("pendências do dia", () => {
  it("exige login", async () => expect((await call("GET /admin/pendencias")).status).toBe(401));

  it("tela e API usam o mesmo prazo de pagamento parado", () => expect(DIAS_SEM_PAGAR[0]).toBe(DIAS_PAGAMENTO_PARADO));

  it.each<[PendenciaTipo, string, (json: never) => number]>([
    ["inscricoes_sem_pagar", "inscricoes?status=aguardando_pagamento&semPagarDias=2", (json: { resumo: { listadas: number } }) => json.resumo.listadas],
    ["combos_sem_pagar", "compras-combos?status=aguardando_pagamento&semPagarDias=2", (json: { resumo: { compras: number } }) => json.resumo.compras],
    ["pedidos_sem_pagar", "pedidos?status=aguardando&semPagarDias=2", (json: { resumo: { pedidos: number } }) => json.resumo.pedidos],
    ["pedidos_para_separar", "pedidos?status=pago", (json: { resumo: { pedidos: number } }) => json.resumo.pedidos],
    ["medalhas_para_enviar", "entregas?situacao=concluido&status=pendente", (json: { resumo: { participantes: number } }) => json.resumo.participantes],
    ["cadastros_para_conferir", "conferencias", (json: { items: unknown[] }) => json.items.length],
    ["medalhas_acabando", "medalhas", (json: { items: { estoqueBaixo: boolean }[] }) => json.items.filter((item) => item.estoqueBaixo).length],
    ["produtos_acabando", "produtos", (json: { items: { estoqueBaixo: boolean }[] }) => json.items.filter((item) => item.estoqueBaixo).length],
  ])("%s bate com a lista que abre", async (tipo, path, total) => {
    const { quantidade } = await pendencia(tipo);
    expect(quantidade).toBeGreaterThan(0);
    expect(quantidade).toBe(total((await get(path)) as never));
  });

  it("pagamento de ontem ainda não é pendência; de anteontem, sim", async () => {
    for (const item of store().pedidos) item.status = "entregue";
    const order = store().pedidos[0]!;
    Object.assign(order, { status: "aguardando", data: "2026-12-21" });
    expect((await pendencia("pedidos_sem_pagar")).quantidade).toBe(0);
    order.data = "2026-12-20";
    expect(await pendencia("pedidos_sem_pagar")).toMatchObject({ quantidade: 1, valorCentavos: order.totalCentavos });
  });

  it("não cobra inscrição de desafio que já terminou", async () => {
    for (const item of store().inscricoes) item.status = "pago";
    const old = store().inscricoes.find((item) => item.desafioId === "des_serra")!;
    old.status = "aguardando_pagamento";
    expect((await pendencia("inscricoes_sem_pagar")).quantidade).toBe(0);
  });

  it("combo com desafio encerrado sai da cobrança", async () => {
    const before = await pendencia("combos_sem_pagar");
    const compra = store().comprasCombo.find((item) => item.status === "aguardando_pagamento" && item.data <= "2026-12-20")!;
    expect(before.valorCentavos).toBe(compra.valorCentavos);
    compra.desafioIds = ["des_serra", "des_cores"];
    expect((await pendencia("combos_sem_pagar")).quantidade).toBe(before.quantidade - 1);
  });

  it("produto que zerou à venda conta; fora da loja, não", async () => {
    const [first, ...others] = store().produtos;
    for (const item of others) item.ativo = false;
    Object.assign(first!, { ativo: true, estoque: 0 });
    expect((await pendencia("produtos_acabando")).quantidade).toBe(1);
    first!.ativo = false;
    expect((await pendencia("produtos_acabando")).quantidade).toBe(0);
  });
});
