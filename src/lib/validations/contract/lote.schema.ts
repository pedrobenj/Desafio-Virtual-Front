import { z } from "zod";
import { idSchema } from "./common.schema";

export const idsLoteSchema = z.array(idSchema).min(1).max(100);

/** O que outra pessoa já mudou, ou não pode mudar, fica como está e volta em `recusados`. */
export const loteSchema = z.object({ alterados: z.array(idSchema), recusados: z.array(idSchema) });
