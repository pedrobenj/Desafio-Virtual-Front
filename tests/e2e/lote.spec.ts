import { expect, test } from "@playwright/test";
import { login } from "./support";

test("marca vários pedidos de um estado como separados", async ({ page }) => {
  await login(page);
  await page.goto("/admin/loja");
  const main = page.getByRole("main");
  await main.getByRole("button", { name: "Pago", exact: true }).click();
  await main.getByRole("button", { name: /^São Paulo/ }).click();
  await expect(main.getByRole("button", { name: /^São Paulo/, pressed: true })).toBeVisible();

  await main.getByRole("button", { name: "Marcar vários" }).click();
  const bar = main.getByRole("region", { name: "Marcar vários" });
  await bar.getByRole("button", { name: /^Marcar todos: Pago \(\d+\)$/ }).click();
  await expect(main.getByRole("checkbox", { checked: false })).toHaveCount(0);
  await bar.getByRole("button", { name: "Marcar como separados" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByText("não volta para a etapa anterior")).toBeVisible();
  await dialog.getByRole("button", { name: "Marcar como separados" }).click();

  await expect(page.getByText(/^\d+ pedidos?: separado\.$/)).toBeVisible();
  await expect(main.getByText("Nenhum pedido")).toBeVisible();
  await expect(bar).toHaveCount(0);
});

test("marca uma medalha em lote e desfaz", async ({ page }) => {
  await login(page);
  await page.goto("/admin/relatorios");
  const main = page.getByRole("main");
  await main.getByRole("button", { name: "Entregas", exact: true }).click();
  await main.getByRole("button", { name: /^Desafio:/ }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Todos os desafios" }).click();
  await main.getByRole("button", { name: "Prontas para enviar" }).click();
  await main.getByRole("button", { name: "Marcar vários" }).click();
  await expect(main.getByText("Meta em curso")).toHaveCount(0);
  const box = main.getByRole("checkbox").last();
  const name = (await box.getAttribute("aria-label"))!;
  await box.click();
  await expect(main.getByText("1 marcado")).toBeVisible();
  await main.getByRole("button", { name: "Marcar como separadas" }).click();
  await expect(page.getByText("1 medalha: separada.")).toBeVisible();
  await page.getByRole("button", { name: "Desfazer" }).click();
  await expect(page.getByText("Mudança desfeita.")).toBeVisible();
  await main.getByRole("button", { name: "Marcar vários" }).click();
  await expect(main.getByRole("checkbox", { name })).toBeVisible();
});
