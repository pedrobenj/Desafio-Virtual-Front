import { z } from "zod";
import { emptyToNull, onlyDigits } from "@/lib/utils/parse";
import type { EnderecoRequest } from "@/types/endereco.interface";

export const enderecoFormShape = {
  cep: z.string().refine((value) => onlyDigits(value).length === 8, "O CEP precisa ter 8 dígitos."),
  logradouro: z.string().trim().min(2, "Informe a rua."),
  numero: z.string().trim().min(1, "Informe o número ou S/N."),
  complemento: z.string(),
  bairro: z.string().trim().min(2, "Informe o bairro."),
  uf: z.string().length(2, "Escolha o estado."),
  codigoIbge: z.string().min(7, "Escolha a cidade."),
};
export type EnderecoFormValues = z.infer<z.ZodObject<typeof enderecoFormShape>>;

export const emptyEndereco: EnderecoFormValues = {
  cep: "",
  logradouro: "",
  numero: "",
  complemento: "",
  bairro: "",
  uf: "",
  codigoIbge: "",
};

export function toEnderecoRequest(values: EnderecoFormValues): EnderecoRequest {
  return {
    cep: onlyDigits(values.cep),
    logradouro: values.logradouro,
    numero: values.numero,
    complemento: emptyToNull(values.complemento),
    bairro: values.bairro,
    codigoIbge: values.codigoIbge,
  };
}
