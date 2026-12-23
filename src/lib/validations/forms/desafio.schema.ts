import { z } from "zod";
import { MODALIDADE } from "@/enums/modalidade.enum";
import { emptyToNull } from "@/lib/utils/parse";
import type { DesafioAdmin, SalvarDesafioRequest } from "@/types/desafio.interface";

export const desafioFormSchema = z
  .object({
    nome: z.string().trim().min(3, "Dê um nome ao desafio.").max(80, "Use até 80 letras."),
    descricao: z.string().trim().max(1000, "Use até 1000 letras."),
    grupoWhatsapp: z
      .string()
      .trim()
      .regex(/^(https:\/\/chat\.whatsapp\.com\/\S+)?$/, "Use um link que comece com https://chat.whatsapp.com/"),
    inicio: z.string().min(1, "Informe o início."),
    fim: z.string().min(1, "Informe o término."),
    vagasTotais: z.string().regex(/^([1-9]\d{0,4})?$/, "Use um número maior que zero ou deixe vazio."),
    modalidades: z.array(z.enum(MODALIDADE)).min(1, "Escolha ao menos uma modalidade."),
    inscricoesAbertas: z.boolean(),
    publicado: z.boolean(),
  })
  .refine(({ inicio, fim }) => !inicio || !fim || fim >= inicio, {
    path: ["fim"],
    message: "O término precisa ser depois do início.",
  });
export type DesafioFormValues = z.infer<typeof desafioFormSchema>;

export const DESAFIO_STEP_FIELDS: Record<1 | 2 | 3, (keyof DesafioFormValues)[]> = {
  1: ["nome", "descricao", "grupoWhatsapp"],
  2: ["inicio", "fim", "vagasTotais"],
  3: ["modalidades", "inscricoesAbertas", "publicado"],
};

export function toDesafioForm(desafio: DesafioAdmin | null): DesafioFormValues {
  return {
    nome: desafio?.nome ?? "",
    descricao: desafio?.descricao ?? "",
    grupoWhatsapp: desafio?.grupoWhatsapp ?? "",
    inicio: desafio?.inicio ?? "",
    fim: desafio?.fim ?? "",
    vagasTotais: desafio?.vagasTotais ? String(desafio.vagasTotais) : "",
    modalidades: desafio?.modalidades ?? [...MODALIDADE],
    inscricoesAbertas: desafio?.inscricoesAbertas ?? true,
    publicado: desafio?.publicado ?? false,
  };
}

export function toDesafioRequest(values: DesafioFormValues, capaArquivoId: string | null): SalvarDesafioRequest {
  return {
    ...values,
    grupoWhatsapp: emptyToNull(values.grupoWhatsapp),
    vagasTotais: values.vagasTotais ? Number(values.vagasTotais) : null,
    capaArquivoId,
  };
}
