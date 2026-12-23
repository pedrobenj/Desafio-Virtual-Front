import { z } from "zod";
import { CONFERENCIA_TIPO } from "@/enums/conferencia-tipo.enum";
import { INSCRICAO_STATUS } from "@/enums/inscricao-status.enum";
import { SEGMENTO_PARTICIPANTE } from "@/enums/segmento-participante.enum";
import {
  cepSchema,
  idSchema,
  listaSchema,
  metrosPositivosSchema,
  metrosSchema,
  nomeCompletoSchema,
  percentualSchema,
  whatsappSchema,
} from "./common.schema";

export const participanteResumoSchema = z.object({
  id: idSchema,
  nome: z.string(),
  whatsapp: z.string(),
  cidade: z.string(),
  desafios: z.number().int(),
  distanciaMetros: metrosSchema,
});
export const participantesSchema = listaSchema(participanteResumoSchema).extend({
  resumo: z.object({
    pessoas: z.number().int(),
    voltaram: z.number().int(),
    distanciaMetros: metrosSchema,
    conferenciasPendentes: z.number().int(),
  }),
});
export const filtroParticipantesSchema = z.strictObject({
  busca: z.string().trim().max(80).optional(),
  segmento: z.enum(SEGMENTO_PARTICIPANTE).optional(),
  cursor: z.string().optional(),
});

export const participanteFichaSchema = z.object({
  id: idSchema,
  nome: z.string(),
  whatsapp: z.string(),
  cep: z.string().nullable(),
  cidade: z.string(),
  codigoIbge: z.string().nullable(),
  medalhas: z.number().int(),
  distanciaMetros: metrosSchema,
  inscricoes: z.array(
    z.object({
      id: idSchema,
      desafioNome: z.string(),
      status: z.enum(INSCRICAO_STATUS),
      distanciaMetros: metrosSchema,
      metaMetros: metrosPositivosSchema,
      percentual: percentualSchema,
    }),
  ),
});

export const editarParticipanteRequestSchema = z.strictObject({
  nome: nomeCompletoSchema,
  whatsapp: whatsappSchema,
  cep: cepSchema,
  codigoIbge: z.string().regex(/^\d{7}$/),
});

export const conferenciaSchema = z.object({
  id: idSchema,
  tipo: z.enum(CONFERENCIA_TIPO),
  participante: z.object({ id: idSchema, nome: z.string(), whatsapp: z.string() }),
  atual: z.string(),
  sugestao: z.string().nullable(),
});
export const conferenciasSchema = listaSchema(conferenciaSchema).extend({
  resumo: z.object({ pendentes: z.number().int(), conferidas: z.number().int() }),
});
export const resolverConferenciaRequestSchema = z.strictObject({
  acao: z.enum(["aceitar_sugestao", "esta_certo"]),
});
