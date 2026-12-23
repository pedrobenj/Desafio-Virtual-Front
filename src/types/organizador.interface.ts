import type { z } from "zod";
import type { organizadorSchema } from "@/lib/validations/contract/organizador.schema";

export type Organizador = z.infer<typeof organizadorSchema>;
