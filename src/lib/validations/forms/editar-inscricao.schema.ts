import { z } from "zod";
import { nomeFieldSchema } from "./inscricao.schema";

export const editarInscricaoFormSchema = z.object({
  nome: nomeFieldSchema,
  desafioId: z.string().min(1, "Escolha o desafio."),
  metaMetros: z.string().min(1, "Escolha a meta."),
});
export type EditarInscricaoFormValues = z.infer<typeof editarInscricaoFormSchema>;
