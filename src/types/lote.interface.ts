import type { z } from "zod";
import type { loteSchema } from "@/lib/validations/contract/lote.schema";

export type Lote = z.infer<typeof loteSchema>;

export interface MudarStatusLote<S extends string> {
  ids: string[];
  status: S;
  statusEsperado: S;
}
