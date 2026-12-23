import { z } from "zod";
import { MODALIDADE } from "@/enums/modalidade.enum";
import { metrosPositivosSchema, metrosSchema } from "./common.schema";

export const rankingItemSchema = z.object({
  posicao: z.number().int().positive(),
  nome: z.string(),
  distanciaMetros: metrosSchema,
});

export const rankingSchema = z.object({
  desafioNome: z.string(),
  metaMetros: metrosPositivosSchema,
  modalidade: z.enum(MODALIDADE),
  metasMetros: z.array(metrosPositivosSchema),
  modalidades: z.array(z.enum(MODALIDADE)),
  items: z.array(rankingItemSchema).max(100),
  nextCursor: z.string().nullable(),
});
