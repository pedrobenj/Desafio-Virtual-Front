import { z } from "zod";
import { FORMA_ENTREGA } from "@/enums/forma-entrega.enum";
import { FORMA_PAGAMENTO } from "@/enums/forma-pagamento.enum";
import { MODALIDADE } from "@/enums/modalidade.enum";
import { phoneToE164 } from "@/lib/utils/parse";
import type { ComboPublico, ComprarComboRequest } from "@/types/combo-publico.interface";
import { phoneFieldSchema } from "./consulta.schema";
import { emptyEndereco, enderecoFormShape, toEnderecoRequest } from "./endereco.schema";
import { nomeFieldSchema } from "./inscricao.schema";

export const comboInscricaoFormSchema = z.object({
  itens: z.array(
    z.object({
      desafioId: z.string(),
      metaMetros: z.number().int().positive("Escolha uma meta."),
      modalidade: z.enum(MODALIDADE),
      formaEntrega: z.enum(FORMA_ENTREGA),
    }),
  ),
  nome: nomeFieldSchema,
  whatsapp: phoneFieldSchema,
  ...enderecoFormShape,
  formaPagamento: z.enum(FORMA_PAGAMENTO),
  aceiteRegulamento: z.boolean().refine((value) => value, "Aceite o regulamento para continuar."),
  consentimentoMensagens: z.boolean(),
});
export type ComboInscricaoFormValues = z.infer<typeof comboInscricaoFormSchema>;

/** Campos validados ao sair de cada passo. */
export const COMBO_STEP_FIELDS: Record<1 | 2 | 3, (keyof ComboInscricaoFormValues)[]> = {
  1: ["itens"],
  2: ["nome", "whatsapp", "cep", "logradouro", "numero", "complemento", "bairro", "uf", "codigoIbge"],
  3: ["formaPagamento", "aceiteRegulamento", "consentimentoMensagens"],
};

const DEFAULT_META = 100_000;

export const emptyComboInscricao = (combo: ComboPublico): ComboInscricaoFormValues => ({
  itens: combo.desafios.map((desafio) => ({
    desafioId: desafio.id,
    metaMetros: desafio.metasMetros.includes(DEFAULT_META) ? DEFAULT_META : desafio.metasMetros[0]!,
    modalidade: desafio.modalidades[0]!,
    formaEntrega: desafio.formasEntrega[0]!,
  })),
  nome: "",
  whatsapp: "",
  ...emptyEndereco,
  formaPagamento: "pix",
  aceiteRegulamento: false,
  consentimentoMensagens: false,
});

export const toComprarComboRequest = (values: ComboInscricaoFormValues): ComprarComboRequest => ({
  itens: values.itens,
  participante: { nome: values.nome, whatsapp: phoneToE164(values.whatsapp) },
  endereco: toEnderecoRequest(values),
  formaPagamento: values.formaPagamento,
  aceiteRegulamento: true,
  consentimentoMensagens: values.consentimentoMensagens,
});
