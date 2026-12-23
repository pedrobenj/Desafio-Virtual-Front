import { z } from "zod";
import { EXPORTACAO_FORMATO, EXPORTACAO_TIPO, INSCRICAO_COLUNA } from "@/enums/exportacao.enum";
import { idSchema } from "./common.schema";

export const exportacaoRequestSchema = z.strictObject({
  tipo: z.enum(EXPORTACAO_TIPO),
  formato: z.enum(EXPORTACAO_FORMATO),
  desafioId: idSchema.optional(),
  colunas: z.array(z.enum(INSCRICAO_COLUNA)).min(1).optional(),
  filtros: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).optional(),
});
