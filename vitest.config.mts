import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fromRoot("./src"),
      // Fora do Next não existe a fronteira servidor/navegador.
      "server-only": fromRoot("./tests/support/empty.ts"),
    },
  },
  test: {
    env: {
      API_URL: "http://api.exemplo.test/api/v1",
      BFF_SECRET: "segredo-somente-de-teste",
      USE_MOCK_API: "true",
      NEXT_PUBLIC_SITE_URL: "http://localhost:3101",
      APP_ENV: "test",
    },
    restoreMocks: true,
    projects: [
      { extends: true, test: { name: "servidor", environment: "node", include: ["tests/{unit,contract}/**/*.test.ts"] } },
      {
        extends: true,
        test: { name: "tela", environment: "jsdom", include: ["tests/component/**/*.test.tsx"], setupFiles: ["tests/support/setup-dom.ts"] },
      },
    ],
  },
});
