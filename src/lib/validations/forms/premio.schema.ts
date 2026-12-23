import { z } from "zod";

export const premioFormSchema = z.object({ premio: z.string().trim().min(2, "Descreva o prêmio.").max(120, "Use até 120 letras.") });
export type PremioFormValues = z.infer<typeof premioFormSchema>;
