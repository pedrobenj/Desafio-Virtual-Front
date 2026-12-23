import { z } from "zod";
import { FORMA_PAGAMENTO } from "@/enums/forma-pagamento.enum";
import { INSCRICAO_STATUS } from "@/enums/inscricao-status.enum";
import { MODALIDADE } from "@/enums/modalidade.enum";
import {
  centavosSchema,
  diaSchema,
  idSchema,
  metrosPositivosSchema,
  nomeCompletoSchema,
} from "./common.schema";
import { marcoPercentualSchema, progressoSchema } from "./painel.schema";

export const inscricaoAdminSchema = z.object({
  id: idSchema,
  codigo: z.string(),
  participante: z.object({
    id: idSchema,
    nome: z.string(),
    whatsapp: z.string(),
    cidade: z.string(),
  }),
  desafio: z.object({ id: idSchema, nome: z.string() }),
  modalidade: z.enum(MODALIDADE),
  status: z.enum(INSCRICAO_STATUS),
  data: diaSchema,
  valorCentavos: centavosSchema,
  formaPagamento: z.enum(FORMA_PAGAMENTO).nullable(),
  progresso: progressoSchema,
  lancamento: z.object({
    permitido: z.boolean(),
    motivoBloqueio: z.string().nullable(),
    dataMinima: diaSchema,
    dataMaxima: diaSchema,
  }),
});

export const inscricoesAdminSchema = z.object({
  items: z.array(inscricaoAdminSchema).max(100),
  nextCursor: z.string().nullable(),
  resumo: z.object({
    listadas: z.number().int(),
    pagas: z.number().int(),
    cortesias: z.number().int(),
    recebidoCentavos: centavosSchema,
  }),
});

export const filtroInscricoesSchema = z.strictObject({
  busca: z.string().trim().max(80).optional(),
  status: z.enum(INSCRICAO_STATUS).optional(),
  desafioId: idSchema.optional(),
  metaMetros: z.coerce.number().int().positive().optional(),
  de: diaSchema.optional(),
  ate: diaSchema.optional(),
  ativas: z.stringbool().or(z.boolean()).optional(),
  semPagarDias: z.coerce.number().int().min(1).max(365).optional(),
  cursor: z.string().optional(),
  limite: z.coerce.number().int().min(1).max(100).optional(),
});

export const editarInscricaoRequestSchema = z.strictObject({
  nome: nomeCompletoSchema.optional(),
  metaMetros: metrosPositivosSchema.optional(),
  desafioId: idSchema.optional(),
});

export const mudarStatusInscricaoRequestSchema = z.strictObject({
  status: z.enum(INSCRICAO_STATUS),
  statusEsperado: z.enum(INSCRICAO_STATUS),
});

/** Todo lançamento do admin grava motivo; o autor vem da sessão. */
export const lancarKmAdminRequestSchema = z.strictObject({
  data: diaSchema,
  distanciaMetros: metrosPositivosSchema,
  observacao: z.string().trim().max(200).nullable(),
  motivo: z.string().trim().min(3, "Informe o motivo do lançamento.").max(200),
});
export const lancamentoAdminSchema = z.object({
  registroId: idSchema,
  marcosNovos: z.array(marcoPercentualSchema),
  inscricao: inscricaoAdminSchema,
});
