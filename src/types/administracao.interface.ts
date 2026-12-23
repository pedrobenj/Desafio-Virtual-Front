import type { z } from "zod";
import type {
  administradorSchema,
  loginRequestSchema,
  sessaoAdminSchema,
} from "@/lib/validations/contract/administracao.schema";

export type Administrador = z.infer<typeof administradorSchema>;
export type LoginRequest = z.infer<typeof loginRequestSchema>;
export type SessaoAdmin = z.infer<typeof sessaoAdminSchema>;
