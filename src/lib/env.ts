import "server-only";
import { z } from "zod";

const envSchema = z
  .object({
    API_URL: z.url(),
    BFF_SECRET: z.string().min(16),
    USE_MOCK_API: z.stringbool().default(false),
    NEXT_PUBLIC_SITE_URL: z.url(),
    /** A Vercel define sozinha. Fora dela, a medição de visitas fica desligada. */
    VERCEL: z.stringbool().default(false),
    APP_ENV: z.enum(["development", "test", "production"]).default("development"),
  })
  .refine((value) => !(value.USE_MOCK_API && value.APP_ENV === "production"), {
    path: ["USE_MOCK_API"],
    message: "O mock é proibido em produção.",
  });

function readEnv() {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    // Só os nomes: valores de ambiente nunca vão para o log.
    const fields = parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`);
    throw new Error(`Variáveis de ambiente inválidas:\n${fields.join("\n")}`);
  }
  return parsed.data;
}

export const env = readEnv();
