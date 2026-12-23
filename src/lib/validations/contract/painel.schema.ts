import { z } from "zod";
import { DESAFIO_STATUS } from "@/enums/desafio-status.enum";
import { ENTREGA_STATUS } from "@/enums/entrega-status.enum";
import { FORMA_ENTREGA } from "@/enums/forma-entrega.enum";
import { INSCRICAO_STATUS } from "@/enums/inscricao-status.enum";
import { MODALIDADE } from "@/enums/modalidade.enum";
import { NIVEL_ACESSO } from "@/enums/nivel-acesso.enum";
import {
  diaSchema,
  idSchema,
  instanteSchema,
  metrosPositivosSchema,
  metrosSchema,
  percentualSchema,
  whatsappSchema,
} from "./common.schema";
import { capaSchema } from "./desafio.schema";

export const consultaRequestSchema = z.strictObject({ whatsapp: whatsappSchema });
export const validarCodigoRequestSchema = z.strictObject({
  codigo: z.string().regex(/^\d{6}$/, "O código tem 6 dígitos."),
});
export const sessaoParticipanteSchema = z.object({
  token: z.string(),
  expiraEm: instanteSchema,
  nivelAcesso: z.enum(NIVEL_ACESSO),
});
export const envioCodigoSchema = z.object({
  destinoMascarado: z.string(),
  expiraEm: instanteSchema,
});

export const entregaResumoSchema = z.object({
  status: z.enum(ENTREGA_STATUS),
  forma: z.enum(FORMA_ENTREGA),
  codigoRastreio: z.string().nullable(),
});

export const progressoSchema = z.object({
  distanciaMetros: metrosSchema,
  metaMetros: metrosPositivosSchema,
  percentual: percentualSchema,
  restanteMetros: metrosSchema,
  diasRestantes: z.number().int().nonnegative(),
  mediaDiariaMetros: metrosSchema.nullable(),
});

const desafioPainelSchema = z.object({
  nome: z.string(),
  slug: z.string(),
  capa: capaSchema,
  inicio: diaSchema,
  fim: diaSchema,
  status: z.enum(DESAFIO_STATUS),
});

export const painelSchema = z.object({
  participante: z
    .object({ nome: z.string(), whatsappMascarado: z.string() })
    .nullable(),
  nivelAcesso: z.enum(NIVEL_ACESSO),
  inscricoes: z.array(
    z.object({
      codigo: z.string(),
      status: z.enum(INSCRICAO_STATUS),
      desafio: desafioPainelSchema,
      progresso: progressoSchema,
      concluida: z.boolean(),
      entrega: entregaResumoSchema.nullable(),
    }),
  ),
});

export const marcoPercentualSchema = z.union([
  z.literal(25),
  z.literal(50),
  z.literal(75),
  z.literal(100),
]);

export const registroKmSchema = z.object({
  id: idSchema,
  data: diaSchema,
  distanciaMetros: metrosPositivosSchema,
  acumuladoMetros: metrosSchema,
  observacao: z.string().nullable(),
  temFoto: z.boolean(),
});

export const painelDetalheSchema = z.object({
  codigo: z.string(),
  participanteNome: z.string(),
  nivelAcesso: z.enum(NIVEL_ACESSO),
  status: z.enum(INSCRICAO_STATUS),
  modalidade: z.enum(MODALIDADE),
  desafio: desafioPainelSchema.extend({
    grupoWhatsapp: z.string().nullable(),
    rankingPublico: z.boolean(),
  }),
  progresso: progressoSchema,
  marcos: z.array(
    z.object({ percentual: marcoPercentualSchema, atingidoEm: instanteSchema.nullable() }),
  ),
  ranking: z
    .object({ posicao: z.number().int().positive(), total: z.number().int().positive() })
    .nullable(),
  registros: z.array(registroKmSchema),
  lancamento: z.object({
    permitido: z.boolean(),
    motivoBloqueio: z.string().nullable(),
    dataMinima: diaSchema,
    dataMaxima: diaSchema,
    maximoPorRegistroMetros: metrosPositivosSchema.nullable(),
    fotoObrigatoria: z.boolean(),
    podeCorrigir: z.boolean(),
  }),
  entrega: entregaResumoSchema.nullable(),
});

export const registrarKmRequestSchema = z.strictObject({
  data: diaSchema,
  distanciaMetros: metrosPositivosSchema,
  observacao: z.string().trim().max(200).nullable(),
  fotoId: idSchema.nullable(),
});

export const registroResultadoSchema = z.object({
  registroId: idSchema,
  marcosNovos: z.array(marcoPercentualSchema),
  painel: painelDetalheSchema,
});
