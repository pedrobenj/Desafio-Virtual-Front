import { expect, test, type Page } from "@playwright/test";
import { login } from "./support";

test("painel exige login e recusa senha errada", async ({ page }) => {
  await page.goto("/admin/inscricoes");
  await expect(page).toHaveURL(/\/admin\/login/);
  await page.getByLabel("E-mail").fill("admin@exemplo.com");
  await page.getByLabel("Senha", { exact: true }).fill("errada");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page.getByText("E-mail ou senha não conferem.")).toBeVisible();
});

test("mostra a senha e preenche o acesso de exemplo", async ({ page }) => {
  await page.goto("/admin/login");
  await page.getByRole("button", { name: "Preencher" }).click();
  const senha = page.getByLabel("Senha", { exact: true });
  await expect(senha).toHaveAttribute("type", "password");
  await page.getByRole("button", { name: "Mostrar senha" }).click();
  await expect(senha).toHaveAttribute("type", "text");
  await expect(senha).toHaveValue("desafio123");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await page.waitForURL(/\/admin$/);
});

test("organizador entra pelo site e volta", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Área do organizador" }).click();
  await page.waitForURL(/\/admin\/login$/);
  await page.getByRole("textbox", { name: "E-mail" }).fill("admin@exemplo.com");
  await page.getByLabel("Senha", { exact: true }).fill("desafio123");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await page.waitForURL(/\/admin$/);
  await page.getByRole("button", { name: "Mais", exact: true }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Ver o site" }).click();
  await expect(page.getByRole("link", { name: "Área do organizador" })).toBeVisible();
});

const status = (page: Page) => page.getByRole("button", { name: /^Status da inscrição/ }).first();

test("muda o status e desfaz", async ({ page }) => {
  await login(page);
  await page.goto("/admin/inscricoes");
  await page.getByLabel("Buscar").fill("Alice Exemplo");
  await expect(page.locator("main li").first()).toContainText("Alice Exemplo");
  const before = (await status(page).innerText()).trim();
  await status(page).click();
  await page.getByRole("dialog").getByRole("button", { name: "Cortesia" }).click();
  await expect(status(page)).toHaveText("Cortesia");
  await page.getByRole("button", { name: "Desfazer" }).click();
  await expect(status(page)).toHaveText(before);
});

test("lança km com motivo", async ({ page }) => {
  await login(page);
  await page.goto("/admin/registrar-km");
  await page.getByLabel("Buscar participante").fill("Caio Amostra");
  await page.locator("main li button").filter({ hasText: "Caio Amostra" }).first().click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "5 km", exact: true }).click();
  await dialog.getByRole("button", { name: "Lançar km" }).click();
  await expect(dialog.getByText("Informe o motivo do lançamento.")).toBeVisible();
  await dialog.getByLabel("Motivo").fill("Enviou pelo WhatsApp");
  await dialog.getByRole("button", { name: "Lançar km" }).click();
  await expect(page.getByText(/5 km para Caio/)).toBeVisible();
});

test("cria um desafio e encontra na lista", async ({ page }) => {
  await login(page);
  await page.goto("/admin/desafios");
  await page.getByRole("button", { name: "Novo desafio" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Nome").fill("Desafio de Teste");
  await dialog.getByRole("button", { name: "Continuar" }).click();
  await dialog.getByLabel("Início").fill("2027-02-01");
  await dialog.getByLabel("Término").fill("2027-02-28");
  await dialog.getByRole("button", { name: "Continuar" }).click();
  await dialog.getByRole("button", { name: "Salvar desafio" }).click();
  await expect(page.locator("main li").filter({ hasText: "Desafio de Teste" })).toBeVisible();
});
