import { defineConfig } from "@playwright/test";

const PORT = 3102;
const baseURL = `http://localhost:${PORT}`;
const phone = { isMobile: true, hasTouch: true, deviceScaleFactor: 2 };

/** Usa a versão compilada em porta própria: não mexe nos dados do `npm run dev`. */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 3,
  timeout: 45_000,
  forbidOnly: Boolean(process.env.CI),
  reporter: "list",
  use: {
    baseURL,
    locale: "pt-BR",
    screenshot: "only-on-failure",
    // Opcional: navegador já instalado, em vez de `npx playwright install chromium`.
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined },
  },
  projects: [
    { name: "celular-360", use: { ...phone, viewport: { width: 360, height: 760 } } },
    { name: "celular-390", testMatch: /telas/, use: { ...phone, viewport: { width: 390, height: 844 } } },
    { name: "computador", testMatch: /telas/, use: { viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    command: `npm run build && npx next start -p ${PORT}`,
    url: baseURL,
    timeout: 180_000,
    env: {
      API_URL: "http://localhost:3100/api/v1",
      BFF_SECRET: "segredo-somente-de-teste",
      USE_MOCK_API: "true",
      NEXT_PUBLIC_SITE_URL: baseURL,
      APP_ENV: "test",
    },
  },
});
