import type { NextRequest } from "next/server";
import { exportacaoRequestSchema } from "@/lib/validations/contract/exportacao.schema";
import { ApiError } from "@/server/api/api-error";
import { downloadExportacao } from "@/server/api/endpoints/admin-resultados";

const fail = (status: number, error: string) => Response.json({ error }, { status });

/** Server action não devolve arquivo, então a exportação passa por aqui. Só aceita a própria origem. */
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return fail(403, "Origem não permitida.");
  const parsed = exportacaoRequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail(400, "Escolha ao menos uma coluna.");
  try {
    const file = await downloadExportacao(parsed.data);
    return new Response(file.body, {
      headers: {
        "Content-Type": file.headers.get("Content-Type") ?? "application/octet-stream",
        "Content-Disposition": file.headers.get("Content-Disposition") ?? "attachment",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    if (error instanceof ApiError) return fail(error.status, error.message);
    throw error;
  }
}
