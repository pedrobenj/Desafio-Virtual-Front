import type { z } from "zod";
import type {
  conferenciaSchema,
  conferenciasSchema,
  editarParticipanteRequestSchema,
  filtroParticipantesSchema,
  participanteFichaSchema,
  participanteResumoSchema,
  participantesSchema,
  resolverConferenciaRequestSchema,
} from "@/lib/validations/contract/participante.schema";

export type ParticipanteResumo = z.infer<typeof participanteResumoSchema>;
export type Participantes = z.infer<typeof participantesSchema>;
export type ParticipanteFicha = z.infer<typeof participanteFichaSchema>;
export type FiltroParticipantes = z.infer<typeof filtroParticipantesSchema>;
export type EditarParticipanteRequest = z.infer<typeof editarParticipanteRequestSchema>;
export type Conferencia = z.infer<typeof conferenciaSchema>;
export type Conferencias = z.infer<typeof conferenciasSchema>;
export type ResolverConferenciaRequest = z.infer<typeof resolverConferenciaRequestSchema>;
