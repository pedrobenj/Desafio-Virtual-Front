import { beforeEach, describe, expect, it } from "vitest";
import { publicName, rankingOf } from "@/server/api/mocks/rules";
import { resetStore, store } from "@/server/api/mocks/store";
import { adminToken, call, currentDesafio, demoPerson } from "../support/mock-api";

const TODAY = "2026-12-22";
const run = (distanciaMetros: number, data = TODAY) => ({ data, distanciaMetros, observacao: null, fotoId: null });

beforeEach(resetStore);

describe("registro de km", () => {
  it("soma ao progresso e devolve o painel recalculado", async () => {
    const { inscricao, writer } = demoPerson();
    const { status, json } = await call(`POST /painel/inscricoes/${inscricao.codigo}/registros`, { token: writer, body: run(8_000) });
    expect(status).toBe(201);
    expect(json.painel.progresso.distanciaMetros).toBe(100_000);
    expect(json.painel.progresso.restanteMetros).toBe(50_000);
  });

  it("exige o código para mudar km", async () => {
    const { inscricao, reader } = demoPerson();
    const { status, json } = await call(`POST /painel/inscricoes/${inscricao.codigo}/registros`, { token: reader, body: run(8_000) });
    expect(status).toBe(403);
    expect(json.error.codigo).toBe("CODIGO_NECESSARIO");
  });

  it.each(["2026-12-23", "2026-11-30"])("recusa a data %s", async (data) => {
    const { inscricao, writer } = demoPerson();
    const { status, json } = await call(`POST /painel/inscricoes/${inscricao.codigo}/registros`, { token: writer, body: run(8_000, data) });
    expect(status).toBe(422);
    expect(json.error.codigo).toBe("DATA_FORA_DO_PERIODO");
  });

  it("não deixa mexer na inscrição de outra pessoa", async () => {
    const { person, writer } = demoPerson();
    const other = store().inscricoes.find((item) => item.participanteId !== person.id)!;
    const read = await call(`GET /painel/inscricoes/${other.codigo}`, { token: writer });
    const write = await call(`POST /painel/inscricoes/${other.codigo}/registros`, { token: writer, body: run(1_000) });
    expect([read.status, write.status]).toEqual([404, 404]);
  });

  it("repetir a mesma chave não lança duas vezes", async () => {
    const { inscricao, writer } = demoPerson();
    const send = () => call(`POST /painel/inscricoes/${inscricao.codigo}/registros`, { token: writer, body: run(1_000), key: "chave-1" });
    await send();
    const { json } = await send();
    expect(json.painel.progresso.distanciaMetros).toBe(93_000);
    expect((await call(`GET /painel/inscricoes/${inscricao.codigo}`, { token: writer })).json.progresso.distanciaMetros).toBe(93_000);
  });
});

describe("marcos", () => {
  it("disparam uma vez, mesmo que os km caiam e subam de novo", async () => {
    const { inscricao, writer } = demoPerson();
    const path = `POST /painel/inscricoes/${inscricao.codigo}/registros`;
    const first = await call(path, { token: writer, body: run(25_000) });
    expect(first.json.marcosNovos).toEqual([75]);
    await call(`DELETE /painel/registros/${first.json.registroId}`, { token: writer });
    const again = await call(path, { token: writer, body: run(25_000) });
    expect(again.json.marcosNovos).toEqual([]);
  });

  it("para em 100%, mas continua somando o total", async () => {
    const { inscricao, writer } = demoPerson();
    const { json } = await call(`POST /painel/inscricoes/${inscricao.codigo}/registros`, { token: writer, body: run(70_000) });
    expect(json.marcosNovos).toEqual([75, 100]);
    expect(json.painel.progresso).toMatchObject({ percentual: 100, distanciaMetros: 162_000, restanteMetros: 0, mediaDiariaMetros: null });
  });
});

describe("ranking", () => {
  it("ordena por km e desempata por quem chegou primeiro", () => {
    const desafio = currentDesafio();
    const [first, second] = store().inscricoes.filter(
      (item) => item.desafioId === desafio.id && item.status === "pago" && item.metaMetros === 150_000 && item.modalidade === "corrida_caminhada",
    );
    const db = store();
    const base = { data: TODAY, distanciaMetros: 500_000, observacao: null, temFoto: false, excluido: false, autor: null, motivo: null };
    db.registros = [
      { ...base, id: "a", inscricaoId: first!.id, criadoEm: "2026-12-20T12:00:00.000Z" },
      { ...base, id: "b", inscricaoId: second!.id, criadoEm: "2026-12-19T12:00:00.000Z" },
    ];
    expect(rankingOf(desafio.id, 150_000, "corrida_caminhada").map((item) => item.inscricao.id)).toEqual([second!.id, first!.id]);
  });

  it("esconde o sobrenome do público", () => {
    expect(publicName("Marina Souza Exemplo")).toBe("Marina E.");
    expect(publicName("Lia")).toBe("Lia");
  });

  it("dashboard e km dos participantes usam a mesma conta", async () => {
    const desafio = currentDesafio();
    const token = adminToken();
    const { json } = await call(`GET /admin/desafios/${desafio.id}/dashboard`, { token });
    const list = await call(`GET /admin/inscricoes?desafioId=${desafio.id}&ativas=true&limite=100`, { token });
    const sum = (list.json.items as { progresso: { distanciaMetros: number } }[]).reduce((total, item) => total + item.progresso.distanciaMetros, 0);
    expect(json.distanciaMetros).toBe(sum);
    expect(sum).toBeGreaterThan(0);
  });
});
