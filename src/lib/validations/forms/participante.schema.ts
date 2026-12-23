import { z } from "zod";
import { formatCep, formatPhone } from "@/lib/utils/format";
import { onlyDigits, phoneToE164 } from "@/lib/utils/parse";
import type { EditarParticipanteRequest, ParticipanteFicha } from "@/types/participante.interface";
import { phoneFieldSchema } from "./consulta.schema";
import { enderecoFormShape } from "./endereco.schema";
import { nomeFieldSchema } from "./inscricao.schema";

export const participanteFormSchema = z.object({
  nome: nomeFieldSchema,
  whatsapp: phoneFieldSchema,
  cep: enderecoFormShape.cep,
  uf: enderecoFormShape.uf,
  codigoIbge: enderecoFormShape.codigoIbge,
});
export type ParticipanteFormValues = z.infer<typeof participanteFormSchema>;

export function toParticipanteForm(ficha: ParticipanteFicha): ParticipanteFormValues {
  return {
    nome: ficha.nome,
    whatsapp: formatPhone(ficha.whatsapp),
    cep: formatCep(ficha.cep ?? ""),
    // Cadastro antigo pode não ter o código do IBGE: a cidade é escolhida de novo.
    uf: ficha.codigoIbge ? (ficha.cidade.split(", ")[1] ?? "") : "",
    codigoIbge: ficha.codigoIbge ?? "",
  };
}

export const toParticipanteRequest = (values: ParticipanteFormValues): EditarParticipanteRequest => ({
  nome: values.nome,
  whatsapp: phoneToE164(values.whatsapp),
  cep: onlyDigits(values.cep),
  codigoIbge: values.codigoIbge,
});
