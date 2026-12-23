import type { z } from "zod";
import type {
  enviarNotificacaoRequestSchema,
  notificacaoAutomaticaSchema,
  notificacaoSchema,
  publicoNotificacaoSchema,
} from "@/lib/validations/contract/comunicacao.schema";

export type PublicoResumo = z.infer<typeof publicoNotificacaoSchema>;
export type EnviarNotificacaoRequest = z.infer<typeof enviarNotificacaoRequestSchema>;
export type Notificacao = z.infer<typeof notificacaoSchema>;
export type NotificacaoAutomaticaItem = z.infer<typeof notificacaoAutomaticaSchema>;
