import { z } from "zod";
import { FORMA_ENTREGA } from "@/enums/forma-entrega.enum";
import { FORMA_PAGAMENTO } from "@/enums/forma-pagamento.enum";
import { MODALIDADE } from "@/enums/modalidade.enum";
import { phoneToE164 } from "@/lib/utils/parse";
import type { CriarInscricaoRequest } from "@/types/inscricao.interface";
import { phoneFieldSchema } from "./consulta.schema";
import { enderecoFormShape, toEnderecoRequest } from "./endereco.schema";

export const nomeFieldSchema = z
  .string()
  .trim()
  .refine((value) => value.split(/\s+/).filter(Boolean).length >= 2, "Informe nome e sobrenome.");

export const inscricaoFormSchema = z.object({
  metaMetros: z.number().int().positive("Escolha uma meta."),
  modalidade: z.enum(MODALIDADE),
  nome: nomeFieldSchema,
  whatsapp: phoneFieldSchema,
  ...enderecoFormShape,
  formaEntrega: z.enum(FORMA_ENTREGA),
  formaPagamento: z.enum(FORMA_PAGAMENTO),
  aceiteRegulamento: z.boolean().refine((value) => value, "Aceite o regulamento para continuar."),
  consentimentoMensagens: z.boolean(),
});
export type InscricaoFormValues = z.infer<typeof inscricaoFormSchema>;

/** Campos validados ao sair de cada passo. */
export const INSCRICAO_STEP_FIELDS: Record<1 | 2 | 3, (keyof InscricaoFormValues)[]> = {
  1: ["metaMetros", "modalidade"],
  2: ["nome", "whatsapp", "cep", "logradouro", "numero", "complemento", "bairro", "uf", "codigoIbge", "formaEntrega"],
  3: ["formaPagamento", "aceiteRegulamento", "consentimentoMensagens"],
};

export function toInscricaoRequest(desafioSlug: string, values: InscricaoFormValues): CriarInscricaoRequest {
  return {
    desafioSlug,
    metaMetros: values.metaMetros,
    modalidade: values.modalidade,
    participante: { nome: values.nome, whatsapp: phoneToE164(values.whatsapp) },
    endereco: toEnderecoRequest(values),
    formaEntrega: values.formaEntrega,
    formaPagamento: values.formaPagamento,
    aceiteRegulamento: true,
    consentimentoMensagens: values.consentimentoMensagens,
  };
}
