import { existsSync, readFileSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as cadastros from "@/server/api/endpoints/admin-cadastros";
import * as comunicacao from "@/server/api/endpoints/admin-comunicacao";
import * as patrocinadores from "@/server/api/endpoints/admin-patrocinadores";
import * as pendencias from "@/server/api/endpoints/admin-pendencias";
import * as resultados from "@/server/api/endpoints/admin-resultados";
import * as vendas from "@/server/api/endpoints/admin-vendas";
import * as painel from "@/server/api/endpoints/painel";
import * as publico from "@/server/api/endpoints/publico";
import { contractRoutes } from "@/server/api/mocks/router";
import { resetStore, store } from "@/server/api/mocks/store";
import { ADMIN_ACCESS_COOKIE, PARTICIPANT_COOKIE } from "@/server/api/session/cookies";
import { adminToken, currentDesafio, demoPerson } from "../support/mock-api";

const jar = vi.hoisted(() => new Map<string, string>());
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ host: "localhost:3101" }),
  cookies: async () => ({
    get: (name: string) => (jar.has(name) ? { name, value: jar.get(name) } : undefined),
    set: (name: string, value: string) => jar.set(name, value),
    delete: ({ name }: { name: string }) => jar.delete(name),
  }),
}));
vi.mock("next/cache", () => ({ cacheTag: () => {}, cacheLife: () => {} }));
vi.mock("next/server", () => ({ connection: async () => {} }));

beforeEach(() => {
  resetStore();
  jar.set(ADMIN_ACCESS_COOKIE, adminToken());
  jar.set(PARTICIPANT_COOKIE, demoPerson().writer);
});

describe("api.md e mock", () => {
  const doc = readFileSync(new URL("../../docs/api.md", import.meta.url), "utf8");
  const documented = [...doc.matchAll(/^\| `(GET|POST|PUT|PATCH|DELETE)` \| `([^`]+)` \| `([^`]+)`/gm)].map(
    ([, method, path, auth]) => `${method} ${path} (${auth})`,
  );
  it("têm as mesmas rotas, com o mesmo acesso", () => {
    expect(documented.length).toBeGreaterThan(50);
    expect(contractRoutes.map((route) => `${route.method} ${route.path} (${route.auth})`).sort()).toEqual(documented.sort());
  });
});

/** Na pasta completa do projeto, a cópia daqui não pode ficar diferente do original. */
describe("cópias iguais ao original", () => {
  it.each([
    ["docs/api.md", "../backend/docs/api.md"],
    ["CLAUDE.md", "../CLAUDE.md"],
  ])("%s", (copy, original) => {
    const root = new URL("../../", import.meta.url);
    const source = new URL(original, root);
    // Quem clona só o front não tem o original para comparar.
    if (!existsSync(source)) return;
    expect(readFileSync(new URL(copy, root), "utf8")).toBe(readFileSync(source, "utf8"));
  });
});

/** O cliente valida cada resposta com o schema do contrato: fora dele, a chamada falha. */
describe("respostas de leitura seguem o schema", () => {
  const id = () => currentDesafio().id;
  const reads: Record<string, () => Promise<unknown>> = {
    organizador: publico.getOrganizador,
    patrocinadores: publico.listPatrocinadores,
    desafios: publico.listDesafios,
    desafio: () => publico.getDesafio("cidade-noturna"),
    "ranking público": () => publico.getRankingPublico("cidade-noturna", {}),
    "combos públicos": publico.listCombos,
    "compra de combo pública": () => publico.getCompraComboPublica(store().comprasCombo[0]!.codigo),
    vitrine: publico.listVitrine,
    painel: painel.getPainel,
    "painel da inscrição": () => painel.getPainelDetalhe(demoPerson().inscricao.codigo),
    "desafios do admin": cadastros.listDesafiosAdmin,
    pendências: pendencias.listPendencias,
    dashboard: () => cadastros.getDashboard(id()),
    inscrições: () => cadastros.listInscricoes({}),
    participantes: () => cadastros.listParticipantes({}),
    participante: () => cadastros.getParticipante(store().participantes[0]!.id),
    conferências: cadastros.listConferencias,
    "ranking do admin": () => resultados.getRankingAdmin(id(), {}),
    premiação: () => resultados.getPremiacao(id(), {}),
    sorteios: () => resultados.listSorteios(id()),
    entregas: () => resultados.listEntregas({}),
    "patrocinadores do admin": patrocinadores.listPatrocinadoresAdmin,
    medalhas: vendas.listMedalhas,
    combos: vendas.listCombos,
    "compras de combos": () => vendas.listComprasCombo(null),
    faturamento: () => vendas.getFaturamento(null),
    produtos: vendas.listProdutos,
    pedidos: () => vendas.listPedidos({}),
    públicos: () => comunicacao.listPublicos(id()),
    notificações: comunicacao.listNotificacoes,
    automáticas: comunicacao.listAutomaticas,
  };
  it.each(Object.entries(reads))("%s", async (_name, read) => {
    await expect(read()).resolves.toBeTruthy();
  });

  it("desafio inexistente volta como null", async () => expect(await publico.getDesafio("nao-existe")).toBeNull());
});
