import { z } from "zod";
import { FORMA_PAGAMENTO } from "@/enums/forma-pagamento.enum";
import { ILUSTRACAO_DESAFIO, ILUSTRACAO_PRODUTO } from "@/enums/ilustracao.enum";
import { PEDIDO_LOTE_STATUS, PEDIDO_STATUS } from "@/enums/pedido-status.enum";
import { REGIAO } from "@/enums/regiao.enum";
import {
  centavosSchema,
  diaSchema,
  idSchema,
  listaSchema,
  nomeCompletoSchema,
  ufSchema,
  whatsappSchema,
} from "./common.schema";
import { enderecoRequestSchema } from "./endereco.schema";
import { idsLoteSchema } from "./lote.schema";
import { cobrancaSchema } from "./inscricao.schema";

export const produtoVitrineSchema = z.object({
  id: idSchema,
  tipo: z.enum(["medalha", "produto"]),
  nome: z.string(),
  ilustracao: z.enum([...ILUSTRACAO_DESAFIO, ...ILUSTRACAO_PRODUTO]),
  precoCentavos: centavosSchema,
  disponiveis: z.number().int().nonnegative(),
});
export const vitrineSchema = listaSchema(produtoVitrineSchema);

export const criarPedidoRequestSchema = z.strictObject({
  itens: z
    .array(
      z.strictObject({ produtoId: idSchema, quantidade: z.number().int().positive().max(20) }),
    )
    .min(1)
    .max(20),
  participante: z.strictObject({ nome: nomeCompletoSchema, whatsapp: whatsappSchema }),
  endereco: enderecoRequestSchema,
  formaPagamento: z.enum(FORMA_PAGAMENTO),
});

export const pedidoPublicoSchema = z.object({
  codigo: z.string(),
  status: z.enum(PEDIDO_STATUS),
  totalCentavos: centavosSchema,
  cobranca: cobrancaSchema.nullable(),
});

export const produtoAdminSchema = z.object({
  id: idSchema,
  nome: z.string(),
  ilustracao: z.enum(ILUSTRACAO_PRODUTO),
  precoCentavos: centavosSchema,
  estoque: z.number().int().nonnegative(),
  estoqueBaixo: z.boolean(),
  ativo: z.boolean(),
});
export const produtosAdminSchema = listaSchema(produtoAdminSchema);

export const salvarProdutoRequestSchema = z.strictObject({
  nome: z.string().trim().min(2).max(80),
  precoCentavos: centavosSchema.min(1),
  estoque: z.number().int().nonnegative().max(100_000),
  ativo: z.boolean(),
});

export const pedidoAdminSchema = z.object({
  id: idSchema,
  codigo: z.string(),
  participanteNome: z.string(),
  cidade: z.string(),
  uf: z.string(),
  data: diaSchema,
  itens: z.array(z.object({ nome: z.string(), quantidade: z.number().int().positive() })),
  totalCentavos: centavosSchema,
  status: z.enum(PEDIDO_STATUS),
});
export const pedidosAdminSchema = listaSchema(pedidoAdminSchema).extend({
  cidades: z.array(z.string()),
  produtos: z.array(z.object({ id: idSchema, nome: z.string() })),
  resumo: z.object({
    pedidos: z.number().int(),
    itens: z.number().int(),
    totalCentavos: centavosSchema,
    porUf: z.array(z.object({ uf: ufSchema, pedidos: z.number().int(), itens: z.number().int(), totalCentavos: centavosSchema })),
    separacao: z.array(z.object({ produtoId: idSchema, nome: z.string(), quantidade: z.number().int().positive() })),
  }),
});
export const filtroPedidosSchema = z.strictObject({
  status: z.enum(PEDIDO_STATUS).optional(),
  regiao: z.enum(REGIAO).optional(),
  uf: ufSchema.optional(),
  cidade: z.string().max(120).optional(),
  produtoId: idSchema.optional(),
  de: diaSchema.optional(),
  ate: diaSchema.optional(),
  semPagarDias: z.coerce.number().int().min(1).max(365).optional(),
  cursor: z.string().optional(),
});

export const mudarStatusPedidoRequestSchema = z.strictObject({
  status: z.enum(PEDIDO_STATUS),
  statusEsperado: z.enum(PEDIDO_STATUS),
});
export const mudarStatusPedidosRequestSchema = z.strictObject({
  ids: idsLoteSchema,
  status: z.enum(PEDIDO_LOTE_STATUS),
  statusEsperado: z.enum(PEDIDO_STATUS),
});
