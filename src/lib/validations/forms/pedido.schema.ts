import { z } from "zod";
import { FORMA_PAGAMENTO } from "@/enums/forma-pagamento.enum";
import { phoneFieldSchema } from "./consulta.schema";
import { enderecoFormShape } from "./endereco.schema";
import { nomeFieldSchema } from "./inscricao.schema";

export const pedidoFormSchema = z.object({
  nome: nomeFieldSchema,
  whatsapp: phoneFieldSchema,
  ...enderecoFormShape,
  formaPagamento: z.enum(FORMA_PAGAMENTO),
});
export type PedidoFormValues = z.infer<typeof pedidoFormSchema>;
