import { z } from "zod";
import { onlyDigits } from "@/lib/utils/parse";

export const phoneFieldSchema = z
  .string()
  .refine((value) => /^[1-9]\d9\d{8}$/.test(onlyDigits(value)), "Digite o número com DDD, com 11 dígitos.");

export const consultaFormSchema = z.object({ whatsapp: phoneFieldSchema });
export type ConsultaFormValues = z.infer<typeof consultaFormSchema>;
