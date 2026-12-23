import { z } from "zod";
import { FORMA_ENTREGA } from "@/enums/forma-entrega.enum";
import { FORMA_PAGAMENTO } from "@/enums/forma-pagamento.enum";
import { INSCRICAO_STATUS } from "@/enums/inscricao-status.enum";
import { MODALIDADE } from "@/enums/modalidade.enum";
import {
  centavosSchema,
  instanteSchema,
  metrosPositivosSchema,
  nomeCompletoSchema,
  whatsappSchema,
} from "./common.schema";
import { capaSchema } from "./desafio.schema";
import { enderecoRequestSchema } from "./endereco.schema";

export const criarInscricaoRequestSchema = z.strictObject({
  desafioSlug: z.string().min(1),
  metaMetros: metrosPositivosSchema,
  modalidade: z.enum(MODALIDADE),
  participante: z.strictObject({ nome: nomeCompletoSchema, whatsapp: whatsappSchema }),
  endereco: enderecoRequestSchema,
  formaEntrega: z.enum(FORMA_ENTREGA),
  formaPagamento: z.enum(FORMA_PAGAMENTO),
  aceiteRegulamento: z.literal(true),
  consentimentoMensagens: z.boolean(),
});

export const cobrancaSchema = z.object({
  forma: z.enum(FORMA_PAGAMENTO),
  pix: z.object({ copiaECola: z.string(), expiraEm: instanteSchema }).nullable(),
  urlCheckout: z.string().nullable(),
});

/** Situação pública: quem tem o código vê o pagamento, sem telefone nem endereço. */
export const inscricaoPublicaSchema = z.object({
  codigo: z.string(),
  status: z.enum(INSCRICAO_STATUS),
  primeiroNome: z.string(),
  desafio: z.object({ nome: z.string(), slug: z.string(), capa: capaSchema }),
  metaMetros: metrosPositivosSchema,
  modalidade: z.enum(MODALIDADE),
  valorCentavos: centavosSchema,
  cobranca: cobrancaSchema.nullable(),
});
