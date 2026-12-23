import { z } from "zod";
import { PAPEL } from "@/enums/papel.enum";
import { idSchema, instanteSchema } from "./common.schema";

export const loginRequestSchema = z.strictObject({
  email: z.email("Informe um e-mail válido."),
  senha: z.string().min(1, "Informe a senha.").max(200),
});
export const renovarSessaoRequestSchema = z.strictObject({ refreshToken: z.string().min(1) });
export const inicioGoogleRequestSchema = z.strictObject({
  redirectUri: z.url(),
  state: z.string().min(16),
});
export const inicioGoogleSchema = z.object({ urlAutorizacao: z.string() });
export const loginGoogleRequestSchema = z.strictObject({
  codigo: z.string().min(1),
  redirectUri: z.url(),
});
export const sessaoAdminSchema = z.object({
  accessToken: z.string(),
  accessExpiraEm: instanteSchema,
  refreshToken: z.string(),
  refreshExpiraEm: instanteSchema,
});
export const administradorSchema = z.object({
  id: idSchema,
  nome: z.string(),
  email: z.string(),
  papel: z.enum(PAPEL),
});
