import { z } from "zod";
import { cepSchema, listaSchema, ufSchema } from "./common.schema";

export const enderecoCepSchema = z.object({
  cep: cepSchema,
  logradouro: z.string(),
  bairro: z.string(),
  cidade: z.string(),
  uf: ufSchema,
  codigoIbge: z.string().regex(/^\d{7}$/),
});

export const municipioSchema = z.object({
  codigoIbge: z.string().regex(/^\d{7}$/),
  nome: z.string(),
  uf: ufSchema,
});
export const municipiosSchema = listaSchema(municipioSchema);

export const enderecoRequestSchema = z.strictObject({
  cep: cepSchema,
  logradouro: z.string().trim().min(2).max(160),
  numero: z.string().trim().min(1).max(20),
  complemento: z.string().trim().max(80).nullable(),
  bairro: z.string().trim().min(2).max(80),
  codigoIbge: z.string().regex(/^\d{7}$/),
});
