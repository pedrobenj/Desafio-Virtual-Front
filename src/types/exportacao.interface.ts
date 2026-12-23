import type { z } from "zod";
import type { exportacaoRequestSchema } from "@/lib/validations/contract/exportacao.schema";

export type ExportacaoRequest = z.infer<typeof exportacaoRequestSchema>;
