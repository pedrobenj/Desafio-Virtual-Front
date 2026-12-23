import type { z } from "zod";
import type {
  moverPatrocinadorRequestSchema,
  patrocinadorAdminSchema,
  patrocinadorSchema,
  salvarPatrocinadorRequestSchema,
} from "@/lib/validations/contract/patrocinador.schema";

export type Patrocinador = z.infer<typeof patrocinadorSchema>;
export type PatrocinadorAdmin = z.infer<typeof patrocinadorAdminSchema>;
export type SalvarPatrocinadorRequest = z.infer<typeof salvarPatrocinadorRequestSchema>;
export type MoverPatrocinadorRequest = z.infer<typeof moverPatrocinadorRequestSchema>;
