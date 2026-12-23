import { expect, test, type Page } from "@playwright/test";
import { login } from "./support";

/** Outros testes mudam os mesmos dados ao mesmo tempo: a quantidade exata é conferida nos testes unitários. */
async function openTask(page: Page, name: string) {
  await page.getByRole("navigation", { name: "Administração" }).getByRole("link", { name: "Início" }).click();
  await page.getByRole("main").getByRole("link", { name: new RegExp(`^${name}.*\\d+$`) }).click();
}

test("cada pendência abre a lista já filtrada", async ({ page }) => {
  await login(page);
  const main = page.getByRole("main");

  await openTask(page, "Inscrições sem pagar");
  await expect(main.getByRole("button", { name: "Aguardando pagamento", pressed: true })).toBeVisible();
  await expect(main.getByRole("button", { name: "Filtros (1)" })).toBeVisible();

  await openTask(page, "Combos sem pagar");
  await expect(main.getByRole("button", { name: "Aguardando pagamento", pressed: true })).toBeVisible();
  await expect(main.getByRole("button", { name: "Há 2 dias ou mais", pressed: true })).toBeVisible();
  await expect(main.getByText("Dupla de estreia")).toBeVisible();

  await openTask(page, "Pedidos para separar");
  await expect(main.getByRole("button", { name: "Pago", exact: true, pressed: true })).toBeVisible();

  await openTask(page, "Medalhas para enviar");
  await expect(main.getByRole("button", { name: "Prontas para enviar", pressed: true })).toBeVisible();
  await expect(main.getByText(/^\d+ participantes? em/)).toBeVisible();

  await openTask(page, "Cadastros para conferir");
  await expect(main.getByText("Está assim").first()).toBeVisible();

  await openTask(page, "Medalhas acabando");
  await expect(main.getByRole("button", { name: "Acabando", pressed: true })).toBeVisible();
  await expect(main.getByText("Medalha Trilha Verde")).toBeVisible();

  await openTask(page, "Produtos acabando");
  await expect(main.getByText("Squeeze 600 ml")).toBeVisible();
  await expect(main.getByText("Camiseta Correr e Viver")).toHaveCount(0);
});
