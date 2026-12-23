import { beforeEach, describe, expect, it } from "vitest";
import { isActive, isCompleted } from "@/server/api/mocks/rules";
import { resetStore, store } from "@/server/api/mocks/store";
import { adminToken, call } from "../support/mock-api";

beforeEach(resetStore);

const patch = (path: string, body: unknown) => call(`PATCH /admin/${path}`, { body, token: adminToken() });
const ordersIn = (status: string) => store().pedidos.filter((item) => item.status === status);

describe("pedidos em lote", () => {
  it("avança os que podem e recusa os outros, sem travar", async () => {
    const paid = ordersIn("pago").map((item) => item.id);
    const other = ordersIn("enviado")[0]!;
    const { status, json } = await patch("pedidos/status", { ids: [...paid, other.id, "nao-existe"], status: "separado", statusEsperado: "pago" });
    expect(status).toBe(200);
    expect(json).toEqual({ alterados: paid, recusados: [other.id, "nao-existe"] });
    expect(ordersIn("pago")).toHaveLength(0);
    expect(other.status).toBe("enviado");
  });

  it("não confirma pagamento", async () => {
    const order = ordersIn("aguardando")[0]!;
    expect((await patch("pedidos/status", { ids: [order.id], status: "pago", statusEsperado: "aguardando" })).status).toBe(400);
    expect(order.status).toBe("aguardando");
  });

  it("não pula etapa", async () => {
    const order = ordersIn("pago")[0]!;
    const { json } = await patch("pedidos/status", { ids: [order.id], status: "entregue", statusEsperado: "pago" });
    expect(json).toEqual({ alterados: [], recusados: [order.id] });
  });

  it("exige login e de 1 a 100 itens", async () => {
    const body = { ids: ["a"], status: "separado", statusEsperado: "pago" };
    expect((await call("PATCH /admin/pedidos/status", { body })).status).toBe(401);
    expect((await patch("pedidos/status", { ...body, ids: [] })).status).toBe(400);
    expect((await patch("pedidos/status", { ...body, ids: Array.from({ length: 101 }, (_, index) => `p${index}`) })).status).toBe(400);
  });
});

describe("medalhas em lote", () => {
  it("muda só a de quem concluiu e pode ser desfeita", async () => {
    const pending = store().inscricoes.filter((item) => item.entregaStatus === "pendente" && isActive(item));
    const done = pending.filter(isCompleted).map((item) => item.id);
    const running = pending.find((item) => !isCompleted(item))!.id;
    const { json } = await patch("entregas/status", { ids: [...done, running], status: "separada", statusEsperado: "pendente" });
    expect(json).toEqual({ alterados: done, recusados: [running] });
    await patch("entregas/status", { ids: done, status: "pendente", statusEsperado: "separada" });
    expect(store().inscricoes.filter((item) => done.includes(item.id)).every((item) => item.entregaStatus === "pendente")).toBe(true);
  });
});
