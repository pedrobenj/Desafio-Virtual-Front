import { z } from "zod";
import { NIVEL_PATROCINIO } from "@/enums/nivel-patrocinio.enum";
import { idSchema, listaSchema } from "./common.schema";

/** Só `https`: o endereço vira link no site. */
const httpsUrlSchema = z.url({ protocol: /^https$/ });

export const patrocinadorSchema = z.object({
  id: idSchema,
  nome: z.string().min(1),
  nivel: z.enum(NIVEL_PATROCINIO),
  logoUrl: httpsUrlSchema.nullable(),
  siteUrl: httpsUrlSchema.nullable(),
});
export const patrocinadoresSchema = listaSchema(patrocinadorSchema);

export const patrocinadorAdminSchema = patrocinadorSchema.extend({ ativo: z.boolean() });
export const patrocinadoresAdminSchema = listaSchema(patrocinadorAdminSchema);
export const salvarPatrocinadorRequestSchema = z.strictObject({
  nome: z.string().trim().min(2, "Informe o nome da marca.").max(80),
  nivel: z.enum(NIVEL_PATROCINIO),
  siteUrl: httpsUrlSchema.nullable(),
  /** `null` mantém o logo atual. */
  logoArquivoId: idSchema.nullable(),
  ativo: z.boolean(),
});
export const moverPatrocinadorRequestSchema = z.strictObject({ direcao: z.enum(["subir", "descer"]) });
