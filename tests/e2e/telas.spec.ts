import { expect, test, type Page } from "@playwright/test";
import { login } from "./support";

async function expectHealthy(page: Page, path: string, text: string | RegExp) {
  await page.goto(path);
  await expect(page.locator("main").getByText(text).first()).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, `rolagem lateral em ${path}`).toBeLessThanOrEqual(0);
}

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

test("telas públicas cabem na largura e não dão erro", async ({ page }) => {
  const errors = collectErrors(page);
  await expectHealthy(page, "/", "Quem corre com a gente");
  await expectHealthy(page, "/desafios/cidade-noturna", "Regras do desafio");
  await expectHealthy(page, "/desafios/cidade-noturna/inscricao", "Qual é a sua meta?");
  await expectHealthy(page, "/desafios/cidade-noturna/ranking", "1º");
  await expectHealthy(page, "/consulta", "Consultar meu desafio");
  await expectHealthy(page, "/combos", "Separados custam");
  await expectHealthy(page, "/combos/com_1/inscricao", "Quais são as suas metas?");
  await expectHealthy(page, "/combos/nao-existe/inscricao", "Combo indisponível");
  await expectHealthy(page, "/loja", "Complete sua coleção");
  expect(errors).toEqual([]);
});

test("telas do admin cabem na largura e não dão erro", async ({ page }) => {
  const errors = collectErrors(page);
  await expectHealthy(page, "/admin/login", "Entrar no painel");
  await login(page);
  await expectHealthy(page, "/admin", "Inscrições sem pagar");
  await page.getByRole("button", { name: "Desafio", exact: true }).click();
  await expect(page.locator("main").getByText("Km por dia").first()).toBeVisible();
  await expectHealthy(page, "/admin/inscricoes", /\(85\) 95550-/);
  await expectHealthy(page, "/admin/registrar-km", "Buscar participante");
  await expectHealthy(page, "/admin/desafios", "Desafio Cidade Noturna");
  await expectHealthy(page, "/admin/participantes", "Alice Exemplo");
  await expectHealthy(page, "/admin/conferencia", "Está assim");
  await expectHealthy(page, "/admin/patrocinadores", "Farmácia Modelo");
  expect(errors).toEqual([]);
});

test("telas de resultados e vendas cabem na largura e não dão erro", async ({ page }) => {
  const errors = collectErrors(page);
  await login(page);
  await expectHealthy(page, "/admin/relatorios", "Participantes e progresso");
  await page.getByRole("button", { name: "Entregas", exact: true }).click();
  await expect(page.locator("main").getByText("Pendente").first()).toBeVisible();
  await expectHealthy(page, "/admin/ranking", "1º");
  // A meta escolhida começa visível, mesmo quando fica no meio da faixa.
  await expect(page.locator("main").getByRole("button", { name: "150 km", pressed: true })).toBeInViewport({ ratio: 1 });
  await expectHealthy(page, "/admin/premiacao", "Medalha para quem concluiu");
  await expectHealthy(page, "/admin/sorteio", "Concorrem as inscrições pagas");
  await expectHealthy(page, "/admin/medalhas", "Produzidas");
  await expectHealthy(page, "/admin/combos", "Economia de");
  await expectHealthy(page, "/admin/compras-de-combos", "Recebido");
  await expectHealthy(page, "/admin/faturamento", "De onde veio");
  await expectHealthy(page, "/admin/loja", "etapa");
  await expectHealthy(page, "/admin/notificacoes", "Envio simulado.");
  await expectHealthy(page, "/admin/strava", "Desligado");
  expect(errors).toEqual([]);
});

test("patrocinadores aparecem no início", async ({ page }) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "Quem corre com a gente" });
  await section.scrollIntoViewIfNeeded();
  // Outro teste cria e exclui uma marca ao mesmo tempo, por isso a conferência é pelo nome.
  for (const name of ["Academia Exemplo", "Farmácia Modelo", "Padaria Amostra", "Ótica Exemplo", "Rádio Modelo", "Bike Amostra"]) {
    await expect(section.getByRole("listitem").filter({ hasText: name })).toBeVisible();
  }
  await expect(section.getByRole("link", { name: /Academia Exemplo/ })).toHaveAttribute("rel", /sponsored/);
});
