import { z } from "zod";
import { NIVEL_PATROCINIO } from "@/enums/nivel-patrocinio.enum";
import { emptyToNull } from "@/lib/utils/parse";
import type { PatrocinadorAdmin, SalvarPatrocinadorRequest } from "@/types/patrocinador.interface";

/** "minhamarca.com.br" vira "https://minhamarca.com.br". */
export function normalizeSite(text: string): string | null {
  const site = emptyToNull(text);
  if (!site) return null;
  return /^[a-z][a-z\d+.-]*:/i.test(site) ? site.replace(/^http:/i, "https:") : `https://${site}`;
}

const isSite = (text: string) => {
  const site = normalizeSite(text);
  if (site === null) return true;
  if (!URL.canParse(site)) return false;
  const { protocol, hostname } = new URL(site);
  return protocol === "https:" && hostname.includes(".");
};

export const patrocinadorFormSchema = z.object({
  nome: z.string().trim().min(2, "Informe o nome da marca.").max(80, "Use até 80 letras."),
  nivel: z.enum(NIVEL_PATROCINIO),
  site: z.string().refine(isSite, "Informe um endereço como www.marca.com.br ou deixe vazio."),
  ativo: z.boolean(),
});
export type PatrocinadorFormValues = z.infer<typeof patrocinadorFormSchema>;

export const toPatrocinadorForm = (patrocinador: PatrocinadorAdmin | null): PatrocinadorFormValues => ({
  nome: patrocinador?.nome ?? "",
  nivel: patrocinador?.nivel ?? "apoio",
  site: patrocinador?.siteUrl ?? "",
  ativo: patrocinador?.ativo ?? true,
});

export const toPatrocinadorRequest = (values: PatrocinadorFormValues, logoArquivoId: string | null): SalvarPatrocinadorRequest => ({
  nome: values.nome,
  nivel: values.nivel,
  siteUrl: normalizeSite(values.site),
  logoArquivoId,
  ativo: values.ativo,
});
