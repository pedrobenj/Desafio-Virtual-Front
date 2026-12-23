import { z } from "zod";
import { DESAFIO_STATUS } from "@/enums/desafio-status.enum";
import { ENTREGA_STATUS } from "@/enums/entrega-status.enum";
import { FORMA_ENTREGA } from "@/enums/forma-entrega.enum";
import { MODALIDADE } from "@/enums/modalidade.enum";
import { REGIAO } from "@/enums/regiao.enum";
import { SITUACAO_PARTICIPACAO } from "@/enums/situacao-participacao.enum";
import {
  diaSchema,
  idSchema,
  instanteSchema,
  listaSchema,
  metrosPositivosSchema,
  metrosSchema,
} from "./common.schema";
import { idsLoteSchema } from "./lote.schema";

export const filtroClassificacaoSchema = z.strictObject({
  metaMetros: z.coerce.number().int().positive().optional(),
  modalidade: z.enum(MODALIDADE).optional(),
  cursor: z.string().optional(),
});

export const premiacaoSchema = z.object({
  desafio: z.object({
    id: idSchema,
    nome: z.string(),
    status: z.enum(DESAFIO_STATUS),
    inicio: diaSchema,
    fim: diaSchema,
  }),
  metaMetros: metrosPositivosSchema,
  modalidade: z.enum(MODALIDADE),
  metasMetros: z.array(metrosPositivosSchema),
  modalidades: z.array(z.enum(MODALIDADE)),
  publicadaEm: instanteSchema.nullable(),
  podePublicar: z.boolean(),
  colocados: z.array(
    z.object({
      posicao: z.number().int().positive(),
      nome: z.string(),
      distanciaMetros: metrosSchema,
      premio: z.string(),
      entregue: z.boolean(),
    }),
  ),
  medalhas: z.object({ concluintes: z.number().int(), entregues: z.number().int() }),
});
export const editarPremioRequestSchema = z.strictObject({
  metaMetros: metrosPositivosSchema,
  modalidade: z.enum(MODALIDADE),
  premio: z.string().trim().min(2, "Descreva o prêmio.").max(120).optional(),
  entregue: z.boolean().optional(),
});
export const publicarPremiacaoRequestSchema = z.strictObject({
  metaMetros: metrosPositivosSchema,
  modalidade: z.enum(MODALIDADE),
});

export const sorteioSchema = z.object({
  id: idSchema,
  realizadoEm: instanteSchema,
  autor: z.string(),
  elegiveis: z.number().int().positive(),
  ganhador: z.object({ nome: z.string(), codigo: z.string(), cidade: z.string() }),
});
export const sorteiosSchema = listaSchema(sorteioSchema).extend({
  elegiveisAgora: z.number().int().nonnegative(),
});

export const entregaSchema = z.object({
  inscricaoId: idSchema,
  desafioNome: z.string(),
  participanteNome: z.string(),
  cidade: z.string(),
  uf: z.string(),
  distanciaMetros: metrosSchema,
  metaMetros: metrosPositivosSchema,
  situacao: z.enum(SITUACAO_PARTICIPACAO),
  status: z.enum(ENTREGA_STATUS),
  forma: z.enum(FORMA_ENTREGA),
});
export const entregasSchema = listaSchema(entregaSchema).extend({
  cidades: z.array(z.string()),
  resumo: z.object({
    participantes: z.number().int(),
    cidades: z.number().int(),
    porStatus: z.record(z.enum(ENTREGA_STATUS), z.number().int()),
    porSituacao: z.record(z.enum(SITUACAO_PARTICIPACAO), z.number().int()),
  }),
});
export const filtroEntregasSchema = z.strictObject({
  desafioId: idSchema.optional(),
  regiao: z.enum(REGIAO).optional(),
  uf: z.string().optional(),
  cidade: z.string().optional(),
  metaMetros: z.coerce.number().int().positive().optional(),
  situacao: z.enum(SITUACAO_PARTICIPACAO).optional(),
  status: z.enum(ENTREGA_STATUS).optional(),
  forma: z.enum(FORMA_ENTREGA).optional(),
  cursor: z.string().optional(),
});
export const mudarStatusEntregasRequestSchema = z.strictObject({
  ids: idsLoteSchema,
  status: z.enum(ENTREGA_STATUS),
  statusEsperado: z.enum(ENTREGA_STATUS),
});
export const mudarStatusEntregaRequestSchema = z.strictObject({
  status: z.enum(ENTREGA_STATUS),
  statusEsperado: z.enum(ENTREGA_STATUS),
});
