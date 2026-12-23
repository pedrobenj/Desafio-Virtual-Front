import type { z } from "zod";
import type { rankingItemSchema, rankingSchema } from "@/lib/validations/contract/ranking.schema";
import type { filtroClassificacaoSchema } from "@/lib/validations/contract/resultado.schema";

export type Ranking = z.infer<typeof rankingSchema>;
export type RankingItem = z.infer<typeof rankingItemSchema>;
export type FiltroClassificacao = z.infer<typeof filtroClassificacaoSchema>;
