import { expect, test } from "@playwright/test";

// Busca por papel, não por rótulo: o Next guarda a tela anterior escondida e o rótulo se repete.
test("inscrição, pagamento, km e medalha", async ({ page }) => {
  await page.goto("/");
  // O combo também leva ao desafio; aqui vale o cartão da lista.
  await page.locator("#desafios").getByRole("link", { name: /Desafio Cidade Noturna/ }).click();
  await page.waitForURL("**/desafios/cidade-noturna");
  await page.getByRole("link", { name: "Quero me inscrever" }).click();

  await page.getByRole("button", { name: "25 km", exact: true }).click();
  await page.getByRole("button", { name: "Continuar" }).click();

  await expect(page.getByRole("heading", { name: "Quem vai receber a medalha?" })).toBeVisible();
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByText("Informe nome e sobrenome.")).toBeVisible();
  await page.getByRole("textbox", { name: "Nome completo" }).fill("Teste Exemplo");
  await page.getByRole("textbox", { name: "WhatsApp" }).fill("85955507701");
  await page.getByRole("textbox", { name: "CEP" }).fill("61700000");
  await expect(page.getByLabel("Cidade")).not.toHaveValue("");
  await page.getByRole("textbox", { name: "Rua" }).fill("Rua Exemplo");
  await page.getByRole("textbox", { name: "Número" }).fill("10");
  await page.getByRole("textbox", { name: "Bairro" }).fill("Centro");
  await page.getByRole("button", { name: "Continuar" }).click();

  await page.getByLabel(/aceito o regulamento/).check();
  await page.getByRole("button", { name: "Ir para o pagamento" }).click();
  await expect(page.getByRole("button", { name: "Copiar código Pix" })).toBeVisible();
  await page.getByRole("button", { name: /Simular pagamento/ }).click();
  await expect(page.getByRole("heading", { name: "Inscrição confirmada!" })).toBeVisible();

  await page.getByRole("link", { name: "Ver meu painel" }).click();
  await page.getByRole("textbox", { name: "WhatsApp" }).fill("85955507701");
  await page.getByRole("button", { name: "Ver meu progresso" }).click();
  await page.waitForURL(/\/painel\/CV-/);

  await page.getByRole("button", { name: "Registrar quilômetros" }).click();
  await page.getByRole("textbox", { name: "Código" }).fill("123456");
  await page.getByRole("button", { name: "Confirmar" }).click();
  await page.getByRole("button", { name: "21 km" }).click();
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(page.getByRole("heading", { name: "75%: reta final!" })).toBeVisible();
  await page.getByRole("button", { name: "Continuar" }).click();

  await page.getByRole("button", { name: "Registrar quilômetros" }).click();
  await page.getByRole("button", { name: "5 km", exact: true }).click();
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(page.getByRole("heading", { name: "Medalha conquistada!" })).toBeVisible();
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByText("100% da meta de 25 km")).toBeVisible();

  await page.getByRole("button", { name: /Excluir treino: 5 km/ }).click();
  await expect(page.getByText("84% da meta de 25 km")).toBeVisible();
  await page.getByRole("button", { name: "Desfazer" }).click();
  await expect(page.getByText("100% da meta de 25 km")).toBeVisible();
});

test("número sem inscrição não revela nada", async ({ page }) => {
  await page.goto("/consulta");
  await page.getByRole("textbox", { name: "WhatsApp" }).fill("85955509999");
  await page.getByRole("button", { name: "Ver meu progresso" }).click();
  await expect(page.getByText("Nenhuma inscrição por aqui")).toBeVisible();
});

test("pedido na loja", async ({ page }) => {
  await page.goto("/loja");
  await page.getByRole("button", { name: "Adicionar" }).first().click();
  await page.getByRole("button", { name: /Fazer pedido/ }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Nome completo").fill("Teste Exemplo");
  await dialog.getByLabel("WhatsApp").fill("85955507702");
  await dialog.getByLabel("CEP").fill("61700000");
  await expect(dialog.getByLabel("Cidade")).not.toHaveValue("");
  await dialog.getByLabel("Rua").fill("Rua Exemplo");
  await dialog.getByLabel("Número").fill("10");
  await dialog.getByLabel("Bairro").fill("Centro");
  await dialog.getByRole("button", { name: "Ir para o pagamento" }).click();
  await dialog.getByRole("button", { name: /Simular pagamento/ }).click();
  await expect(dialog.getByText(/Pedido .*pago/)).toBeVisible();
});

test("compra o combo e entra em todos os desafios", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Quero este combo: Dupla de estreia" }).click();
  await page.waitForURL("**/combos/com_1/inscricao");
  await page.getByRole("group", { name: "Desafio Cores de Janeiro" }).getByRole("combobox", { name: "Meta" }).selectOption({ label: "25 km" });
  await page.getByRole("button", { name: "Continuar" }).click();

  await page.getByRole("textbox", { name: "Nome completo" }).fill("Teste Exemplo");
  await page.getByRole("textbox", { name: "WhatsApp" }).fill("85955507703");
  await page.getByRole("textbox", { name: "CEP" }).fill("61700000");
  await expect(page.getByRole("combobox", { name: "Cidade" })).not.toHaveValue("");
  await page.getByRole("textbox", { name: "Rua" }).fill("Rua Exemplo");
  await page.getByRole("textbox", { name: "Número" }).fill("10");
  await page.getByRole("textbox", { name: "Bairro" }).fill("Centro");
  await page.getByRole("button", { name: "Continuar" }).click();

  await page.getByRole("button", { name: "Ir para o pagamento" }).click();
  await expect(page.getByText("Aceite o regulamento para continuar.")).toBeVisible();
  await page.getByRole("checkbox", { name: /aceito o regulamento/ }).check();
  await page.getByRole("button", { name: "Ir para o pagamento" }).click();
  await page.waitForURL(/\/combos\/compras\/CB-/);
  await page.getByRole("button", { name: /Simular pagamento/ }).click();
  await expect(page.getByRole("heading", { name: "Você está em todos!" })).toBeInViewport();

  await page.getByRole("link", { name: "Ver meu painel" }).click();
  await page.getByRole("textbox", { name: "WhatsApp" }).fill("85955507703");
  await page.getByRole("button", { name: "Ver meu progresso" }).click();
  await expect(page.getByRole("link", { name: /Cores de Janeiro/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Trilha Verde/ })).toBeVisible();
});

test("seções aparecem ao rolar a página", async ({ page }) => {
  await page.goto("/");
  const step = page.getByRole("listitem").filter({ hasText: "Conquiste" });
  await expect(step).toHaveCSS("opacity", "0");
  await step.scrollIntoViewIfNeeded();
  await expect(step).toHaveCSS("opacity", "1");
});

test("quem pede menos movimento vê tudo sem animação", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("listitem").filter({ hasText: "Conquiste" })).toHaveCSS("opacity", "1");
  // Sobra só a troca de opacidade, que termina sozinha: nada se desloca nem se repete.
  const moving = await page.evaluate(() =>
    document
      .getAnimations()
      .filter((item) => item.playState === "running" && item.effect instanceof KeyframeEffect)
      .flatMap((item) => (item.effect as KeyframeEffect).getKeyframes())
      .filter((frame) => "transform" in frame || "translate" in frame || "scale" in frame || "rotate" in frame).length,
  );
  expect(moving).toBe(0);
  await expect.poll(() => page.evaluate(() => document.getAnimations().filter((item) => item.playState === "running").length)).toBe(0);
});
