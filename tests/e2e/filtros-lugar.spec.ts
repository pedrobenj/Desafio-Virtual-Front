import { expect, test } from "@playwright/test";
import { login } from "./support";

test("pedidos da loja são filtrados por lugar e exportados", async ({ page }) => {
  await login(page);
  await page.goto("/admin/loja");
  const main = page.getByRole("main");
  await expect(main.getByText("Para separar")).toBeVisible();

  await main.getByRole("button", { name: "Filtros" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByLabel("Estado").getByRole("option")).toHaveCount(28);
  await dialog.getByLabel("Região").selectOption({ label: "Sul" });
  await expect(dialog.getByLabel("Estado").getByRole("option")).toHaveCount(4);
  await dialog.getByRole("button", { name: /^Ver \d+ pedidos?$/ }).click();
  await expect(main.getByRole("button", { name: "Filtros (1)" })).toBeVisible();
  await expect(main.getByRole("button", { name: /^Ceará/ })).toHaveCount(0);

  await main.getByRole("button", { name: /^Paraná/ }).click();
  await expect(main.getByRole("button", { name: /^Paraná/, pressed: true })).toBeVisible();
  await expect(main.getByText("Florianópolis, SC")).toHaveCount(0);
  await expect(main.getByText("Curitiba, PR").first()).toBeVisible();

  await main.getByRole("button", { name: "Exportar" }).click();
  const download = page.waitForEvent("download");
  await dialog.getByRole("button", { name: "CSV" }).click();
  expect((await download).suggestedFilename()).toBe("pedidos.csv");
});

test("entregas juntam todos os desafios e filtram por região", async ({ page }) => {
  await login(page);
  await page.goto("/admin/relatorios");
  const main = page.getByRole("main");
  await main.getByRole("button", { name: "Entregas", exact: true }).click();
  await main.getByRole("button", { name: /^Desafio:/ }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Todos os desafios" }).click();
  await expect(main.getByRole("button", { name: "Desafio: Todos os desafios" })).toBeVisible();
  await expect(main.getByText("Desafio Subida da Serra").first()).toBeVisible();

  await main.getByRole("button", { name: /^Filtros/ }).click();
  await page.getByRole("dialog").getByLabel("Região").selectOption({ label: "Norte" });
  await page.getByRole("dialog").getByRole("button", { name: /^Ver / }).click();
  await expect(main.getByText(/Manaus/).first()).toBeVisible();
  await expect(main.getByText(/Fortaleza/)).toHaveCount(0);
});
