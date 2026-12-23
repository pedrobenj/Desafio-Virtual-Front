import { z } from "zod";

export const idSchema = z.string().min(1).max(64);
export const metrosSchema = z.number().int().nonnegative();
export const metrosPositivosSchema = z.number().int().positive().max(1_000_000);
export const centavosSchema = z.number().int().nonnegative();
export const diaSchema = z.iso.date();
export const instanteSchema = z.iso.datetime();
export const percentualSchema = z.number().min(0).max(100);
export const whatsappSchema = z
  .string()
  .regex(/^\+55[1-9]\d9\d{8}$/, "Informe um WhatsApp com DDD e 9 dígitos.");
export const cepSchema = z.string().regex(/^\d{8}$/, "O CEP precisa ter 8 dígitos.");
export const ufSchema = z.string().regex(/^[A-Z]{2}$/, "UF inválida.");
export const nomeCompletoSchema = z
  .string()
  .trim()
  .min(3)
  .max(120)
  .refine((nome) => nome.split(/\s+/).length >= 2, "Informe nome e sobrenome.");

export function listaSchema<T extends z.ZodType>(item: T) {
  return z.object({ items: z.array(item).max(100), nextCursor: z.string().nullable() });
}

export const semConteudoSchema = z.null();

export const erroSchema = z.object({
  error: z.object({
    codigo: z.string(),
    mensagem: z.string(),
    detalhes: z.unknown().optional(),
    requestId: z.string(),
  }),
});

export const arquivoSchema = z.object({ id: idSchema });
