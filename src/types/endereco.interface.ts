import type { z } from "zod";
import type {
  enderecoCepSchema,
  enderecoRequestSchema,
  municipioSchema,
} from "@/lib/validations/contract/endereco.schema";

export type EnderecoCep = z.infer<typeof enderecoCepSchema>;
export type EnderecoRequest = z.infer<typeof enderecoRequestSchema>;
export type Municipio = z.infer<typeof municipioSchema>;
