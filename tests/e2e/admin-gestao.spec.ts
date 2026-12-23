import { expect, test } from "@playwright/test";
import { login } from "./support";

test.beforeEach(async ({ page }) => login(page));

test("patrocinador criado aparece no site e, excluído, some", async ({ page }) => {
  await page.goto("/admin/patrocinadores");
  await page.getByRole("button", { name: "Novo patrocinador" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Salvar" }).click();
  await expect(dialog.getByText("Informe o nome da marca.")).toBeVisible();
  await dialog.getByRole("textbox", { name: "Nome da marca" }).fill("Marca de Teste");
  await dialog.getByRole("textbox", { name: /^Site/ }).fill("www.example.com");
  await dialog.getByRole("button", { name: "Salvar" }).click();
  const card = page.locator("main li").filter({ hasText: "Marca de Teste" });
  await expect(card).toContainText("www.example.com");
  await page.goto("/");
  await expect(page.getByRole("link", { name: /Marca de Teste/ })).toHaveAttribute("href", "https://www.example.com");
  await page.goto("/admin/patrocinadores");
  await page.getByRole("button", { name: "Excluir Marca de Teste" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Excluir patrocinador" }).click();
  await expect(card).toHaveCount(0);
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Quem corre com a gente" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Marca de Teste/ })).toHaveCount(0);
});

test("abre a ficha e edita o participante", async ({ page }) => {
  await page.goto("/admin/participantes");
  await page.getByLabel("Buscar").fill("Alice Exemplo");
  await expect(page.locator("main li")).toHaveCount(1);
  await page.locator("main li button").click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Editar cadastro" }).click();
  // Este cadastro antigo não tem cidade válida: ela vem do CEP salvo.
  await expect(dialog.getByRole("combobox", { name: "Cidade" })).toHaveValue("2304400");
  await dialog.getByRole("button", { name: "Salvar" }).click();
  await expect(page.getByText("Cadastro atualizado.")).toBeVisible();
});

test("confere um cadastro", async ({ page }) => {
  await page.goto("/admin/conferencia");
  const cards = page.locator("main li");
  await expect(cards.first()).toBeVisible();
  const before = await cards.count();
  await cards.first().getByRole("button", { name: "Está certo" }).click();
  await expect(cards).toHaveCount(before - 1);
});

test("sorteia e mantém o histórico", async ({ page }) => {
  await page.goto("/admin/sorteio");
  await page.getByRole("button", { name: "Sortear", exact: true }).click();
  await expect(page.getByText("3", { exact: true })).toBeVisible();
  await expect(page.getByText("Quem ganhou foi")).toBeHidden();
  // Enquanto os nomes passam, o histórico não entrega quem ganhou.
  await expect(page.getByText("3", { exact: true })).toBeHidden({ timeout: 5_000 });
  await expect(page.locator("main ol li")).toHaveCount(0);
  await expect(page.getByText("Quem ganhou foi")).toBeVisible({ timeout: 8_000 });
  await expect(page.locator("main ol li")).toHaveCount(1);
  await page.getByRole("button", { name: "Sortear outra pessoa" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Sortear" }).click();
  await expect(page.locator("main ol li")).toHaveCount(2, { timeout: 8_000 });
});

test("muda a entrega da medalha e desfaz", async ({ page }) => {
  await page.goto("/admin/relatorios");
  await page.getByRole("button", { name: "Entregas", exact: true }).click();
  const picker = page.getByRole("button", { name: /^Entrega para/ }).first();
  const name = (await picker.getAttribute("aria-label"))!.split(":")[0]!;
  const same = page.getByRole("button", { name: new RegExp(`^${name}:`) });
  const before = await same.innerText();
  const target = before === "Separada" ? "Enviada" : "Separada";
  await same.click();
  await page.getByRole("dialog").getByRole("button", { name: target }).click();
  await expect(same).toHaveText(target);
  await page.getByRole("button", { name: "Desfazer" }).click();
  await expect(same).toHaveText(before);
});

test("envia mensagem simulada e guarda no histórico", async ({ page }) => {
  await page.goto("/admin/notificacoes");
  await page.getByRole("textbox", { name: "Mensagem" }).fill("Oi, {nome}! Teste de aviso.");
  await expect(page.getByText(/^Oi, [^{]+! Teste de aviso\.$/)).toBeVisible();
  await page.getByRole("button", { name: /^Enviar para/ }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Enviar" }).click();
  await expect(page.getByText(/^Envio simulado para/)).toBeVisible();
  await page.getByRole("button", { name: "Enviadas" }).click();
  await expect(page.locator("main li").first()).toContainText("Teste de aviso");
});

test("cria combo só com preço menor que o separado", async ({ page }) => {
  await page.goto("/admin/combos");
  await page.getByRole("button", { name: "Novo combo" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("textbox", { name: "Nome do combo" }).fill("Combo de Teste");
  await dialog.getByRole("checkbox").nth(0).check();
  await dialog.getByRole("checkbox").nth(1).check();
  await dialog.getByRole("textbox", { name: /Preço do combo/ }).fill("9000,00");
  await dialog.getByRole("button", { name: "Salvar" }).click();
  await expect(dialog.getByText(/precisa custar menos/)).toBeVisible();
  await dialog.getByRole("textbox", { name: /Preço do combo/ }).fill("50,00");
  await dialog.getByRole("button", { name: "Salvar" }).click();
  await expect(page.locator("main li").filter({ hasText: "Combo de Teste" })).toBeVisible();
});

test("faturamento leva às inscrições aguardando pagamento", async ({ page }) => {
  await page.goto("/admin/faturamento");
  await page.getByRole("button", { name: /aguardando pagamento/ }).click();
  await expect(page).toHaveURL(/\/admin\/inscricoes$/);
  await expect(page.getByRole("button", { name: /^Status da inscrição/ }).first()).toHaveText("Aguardando pagamento");
});

test("baixa a planilha de participantes", async ({ page }) => {
  await page.goto("/admin/relatorios");
  const download = page.waitForEvent("download");
  await page.locator("main li").filter({ hasText: "Participantes e progresso" }).getByRole("button", { name: /CSV/ }).click();
  expect((await download).suggestedFilename()).toBe("participantes.csv");
});

test("apresenta o pódio do terceiro ao primeiro", async ({ page }) => {
  await page.goto("/admin/premiacao");
  const places = page.locator("main ol li");
  await expect(places).toHaveCount(3);
  await page.getByRole("button", { name: "Apresentar pódio" }).click();
  // O terceiro já apareceu e o primeiro ainda não.
  const shown = () => places.evaluateAll((items) => [items[2]!, items[0]!].map((item) => Number(getComputedStyle(item).opacity) > 0.5));
  await expect.poll(shown, { intervals: [50] }).toEqual([true, false]);
  await expect(places.nth(0)).toHaveCSS("opacity", "1");
});
