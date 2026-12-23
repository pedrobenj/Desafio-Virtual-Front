import type { Page } from "@playwright/test";

/** Credenciais fictícias, que só existem no mock. */
export async function login(page: Page) {
  await page.goto("/admin/login");
  await page.getByLabel("E-mail").fill("admin@exemplo.com");
  await page.getByLabel("Senha", { exact: true }).fill("desafio123");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await page.waitForURL(/\/admin$/);
}
