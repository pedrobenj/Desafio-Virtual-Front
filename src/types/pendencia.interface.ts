import type { z } from "zod";
import type { pendenciaSchema } from "@/lib/validations/contract/pendencia.schema";

export type Pendencia = z.infer<typeof pendenciaSchema>;
