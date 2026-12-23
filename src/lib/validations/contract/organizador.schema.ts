import { z } from "zod";

export const organizadorSchema = z.object({
  nome: z.string(),
  assinatura: z.string(),
});
