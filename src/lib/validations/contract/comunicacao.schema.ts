import { z } from "zod";
import { NOTIFICACAO_AUTOMATICA } from "@/enums/notificacao-automatica.enum";
import { PUBLICO_NOTIFICACAO } from "@/enums/publico-notificacao.enum";
import { idSchema, instanteSchema, listaSchema } from "./common.schema";

export const publicoNotificacaoSchema = z.object({
  publico: z.enum(PUBLICO_NOTIFICACAO),
  quantidade: z.number().int().nonnegative(),
  modelo: z.string(),
  exemplo: z.object({ nome: z.string(), falta: z.string(), desafio: z.string() }).nullable(),
});
export const publicosNotificacaoSchema = listaSchema(publicoNotificacaoSchema);

export const enviarNotificacaoRequestSchema = z.strictObject({
  desafioId: idSchema,
  publico: z.enum(PUBLICO_NOTIFICACAO),
  mensagem: z.string().trim().min(3, "Escreva a mensagem.").max(1000),
});
export const notificacaoSchema = z.object({
  id: idSchema,
  publico: z.enum(PUBLICO_NOTIFICACAO),
  mensagem: z.string(),
  destinatarios: z.number().int(),
  enviadaEm: instanteSchema,
  modo: z.enum(["simulado", "automatico"]),
});
export const notificacoesSchema = listaSchema(notificacaoSchema);

export const notificacaoAutomaticaSchema = z.object({
  tipo: z.enum(NOTIFICACAO_AUTOMATICA),
  ativa: z.boolean(),
});
export const notificacoesAutomaticasSchema = listaSchema(notificacaoAutomaticaSchema);
export const mudarAutomaticaRequestSchema = z.strictObject({ ativa: z.boolean() });
