import { z } from "zod";
import { COMPRA_COMBO_STATUS } from "@/enums/compra-combo-status.enum";
import { FORMA_ENTREGA } from "@/enums/forma-entrega.enum";
import { FORMA_PAGAMENTO } from "@/enums/forma-pagamento.enum";
import { MODALIDADE } from "@/enums/modalidade.enum";
import { centavosSchema, diaSchema, idSchema, listaSchema, metrosPositivosSchema, nomeCompletoSchema, whatsappSchema } from "./common.schema";
import { capaSchema } from "./desafio.schema";
import { enderecoRequestSchema } from "./endereco.schema";
import { cobrancaSchema } from "./inscricao.schema";

export const comboDesafioSchema = z.object({
  id: idSchema,
  slug: z.string(),
  nome: z.string(),
  capa: capaSchema,
  inicio: diaSchema,
  fim: diaSchema,
  metasMetros: z.array(metrosPositivosSchema).min(1),
  modalidades: z.array(z.enum(MODALIDADE)).min(1),
  formasEntrega: z.array(z.enum(FORMA_ENTREGA)).min(1),
});

export const comboPublicoSchema = z.object({
  id: idSchema,
  nome: z.string(),
  desafios: z.array(comboDesafioSchema).min(2),
  precoCentavos: centavosSchema,
  precoSeparadoCentavos: centavosSchema,
  economiaCentavos: centavosSchema,
});
export const combosPublicosSchema = listaSchema(comboPublicoSchema);

export const comprarComboRequestSchema = z.strictObject({
  itens: z
    .array(
      z.strictObject({
        desafioId: idSchema,
        metaMetros: metrosPositivosSchema,
        modalidade: z.enum(MODALIDADE),
        formaEntrega: z.enum(FORMA_ENTREGA),
      }),
    )
    .min(2)
    .max(20),
  participante: z.strictObject({ nome: nomeCompletoSchema, whatsapp: whatsappSchema }),
  endereco: enderecoRequestSchema,
  formaPagamento: z.enum(FORMA_PAGAMENTO),
  aceiteRegulamento: z.literal(true),
  consentimentoMensagens: z.boolean(),
});

/** Como a inscrição pública: sem telefone nem endereço. */
export const compraComboPublicaSchema = z.object({
  codigo: z.string(),
  status: z.enum(COMPRA_COMBO_STATUS),
  primeiroNome: z.string(),
  comboNome: z.string(),
  itens: z.array(
    z.object({
      desafio: z.object({ nome: z.string(), slug: z.string(), capa: capaSchema }),
      metaMetros: metrosPositivosSchema,
      modalidade: z.enum(MODALIDADE),
    }),
  ),
  valorCentavos: centavosSchema,
  cobranca: cobrancaSchema.nullable(),
});
