import { z } from "zod";
import { moneyFieldSchema } from "./configurar-desafio.schema";

/** Quantidade inteira digitada no celular. */
export const quantityFieldSchema = z.string().trim().regex(/^\d{1,5}$/, "Informe a quantidade, sem vírgula.");

export const medalhaFormSchema = z.object({ produzidas: quantityFieldSchema, preco: moneyFieldSchema });
export type MedalhaFormValues = z.infer<typeof medalhaFormSchema>;

export const comboFormSchema = z.object({
  nome: z.string().trim().min(2, "Dê um nome ao combo.").max(80, "Use até 80 letras."),
  desafioIds: z.array(z.string()).min(2, "Escolha ao menos dois desafios."),
  preco: moneyFieldSchema,
  ativo: z.boolean(),
});
export type ComboFormValues = z.infer<typeof comboFormSchema>;

export const produtoFormSchema = z
  .object({
    nome: z.string().trim().min(2, "Informe o nome do produto.").max(80, "Use até 80 letras."),
    preco: moneyFieldSchema,
    estoque: quantityFieldSchema,
    ativo: z.boolean(),
  })
  .refine((values) => !values.ativo || Number(values.estoque) > 0, {
    path: ["estoque"],
    message: "Informe o estoque antes de vender.",
  });
export type ProdutoFormValues = z.infer<typeof produtoFormSchema>;
