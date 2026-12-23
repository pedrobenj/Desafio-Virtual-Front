import { expect, test } from "@playwright/test";
import { login } from "./support";

test("abre no escuro, e o claro vale no site e no admin", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.goto("/");
  expect(await background()).toBe("rgb(0, 0, 0)");

  await page.getByRole("button", { name: "Modo claro" }).click();
  expect(await background()).toBe("rgb(245, 244, 251)");
  await page.reload();
  await expect(page.getByRole("button", { name: "Modo escuro" })).toBeVisible();
  expect(await background()).toBe("rgb(245, 244, 251)");

  await login(page);
  expect(await background()).toBe("rgb(245, 244, 251)");
  await page.getByRole("button", { name: "Modo escuro" }).click();
  expect(await background()).toBe("rgb(0, 0, 0)");
  expect(errors.filter((text) => /hydrat|script/i.test(text))).toEqual([]);
});
