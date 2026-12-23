import { z } from "zod";
import { COMPRA_COMBO_STATUS } from "@/enums/compra-combo-status.enum";
import { FORMA_PAGAMENTO } from "@/enums/forma-pagamento.enum";
import { ILUSTRACAO_DESAFIO } from "@/enums/ilustracao.enum";
import { ORIGEM_RECEITA } from "@/enums/origem-receita.enum";
import { centavosSchema, diaSchema, idSchema, listaSchema } from "./common.schema";

export const medalhaSchema = z.object({
  desafioId: idSchema,
  nome: z.string(),
  ilustracao: z.enum(ILUSTRACAO_DESAFIO),
  produzidas: z.number().int().nonnegative(),
  reservadas: z.number().int().nonnegative(),
  livres: z.number().int().nonnegative(),
  faltam: z.number().int().nonnegative(),
  estoqueBaixo: z.boolean(),
  precoCentavos: centavosSchema,
  vendaAvulsa: z.boolean(),
});
export const medalhasSchema = listaSchema(medalhaSchema).extend({
  resumo: z.object({ produzidas: z.number().int(), reservadas: z.number().int() }),
});
export const editarMedalhaRequestSchema = z.strictObject({
  produzidas: z.number().int().nonnegative().max(100_000).optional(),
  precoCentavos: centavosSchema.min(1).optional(),
  vendaAvulsa: z.boolean().optional(),
});

export const comboSchema = z.object({
  id: idSchema,
  nome: z.string(),
  desafios: z.array(
    z.object({ id: idSchema, nome: z.string(), ilustracao: z.enum(ILUSTRACAO_DESAFIO) }),
  ),
  precoCentavos: centavosSchema,
  precoSeparadoCentavos: centavosSchema,
  economiaCentavos: centavosSchema,
  vendasPagas: z.number().int(),
  ativo: z.boolean(),
});
export const combosSchema = listaSchema(comboSchema);
export const salvarComboRequestSchema = z.strictObject({
  nome: z.string().trim().min(2, "Dê um nome ao combo.").max(80),
  desafioIds: z.array(idSchema).min(2, "Escolha ao menos dois desafios."),
  precoCentavos: centavosSchema.min(1, "Informe o preço."),
  ativo: z.boolean(),
});

export const compraComboSchema = z.object({
  id: idSchema,
  codigo: z.string(),
  participante: z.object({ nome: z.string(), whatsapp: z.string() }),
  comboNome: z.string(),
  quantidadeDesafios: z.number().int().positive(),
  valorCentavos: centavosSchema,
  data: diaSchema,
  formaPagamento: z.enum(FORMA_PAGAMENTO),
  status: z.enum(COMPRA_COMBO_STATUS),
});
export const comprasComboSchema = listaSchema(compraComboSchema).extend({
  resumo: z.object({ compras: z.number().int(), recebidoCentavos: centavosSchema }),
});
export const filtroComprasComboSchema = z.strictObject({
  status: z.enum(COMPRA_COMBO_STATUS).optional(),
  semPagarDias: z.coerce.number().int().min(1).max(365).optional(),
});
export const mudarStatusCompraRequestSchema = z.strictObject({
  status: z.enum(COMPRA_COMBO_STATUS),
  statusEsperado: z.enum(COMPRA_COMBO_STATUS),
});

export const faturamentoSchema = z.object({
  mes: z.string().nullable(),
  totalCentavos: centavosSchema,
  pagamentos: z.number().int(),
  mediaCentavos: centavosSchema,
  porMes: z.array(z.object({ mes: z.string(), totalCentavos: centavosSchema })),
  porOrigem: z.array(z.object({ origem: z.enum(ORIGEM_RECEITA), totalCentavos: centavosSchema })),
  porForma: z.array(z.object({ forma: z.enum(FORMA_PAGAMENTO), totalCentavos: centavosSchema })),
  porDesafio: z.array(
    z.object({
      desafioId: idSchema,
      nome: z.string(),
      inscricoes: z.number().int(),
      totalCentavos: centavosSchema,
    }),
  ),
  aguardando: z.object({ inscricoes: z.number().int(), totalCentavos: centavosSchema }),
});
