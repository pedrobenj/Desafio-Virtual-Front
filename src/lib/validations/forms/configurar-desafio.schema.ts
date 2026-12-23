import { z } from "zod";
import { FORMA_ENTREGA } from "@/enums/forma-entrega.enum";
import { FRETE_TIPO } from "@/enums/frete-tipo.enum";
import { formatKmValue, formatMoney } from "@/lib/utils/format";
import { parseKmToMeters, parseMoneyToCents } from "@/lib/utils/parse";
import type { ConfigurarDesafioRequest, DesafioAdmin } from "@/types/desafio.interface";

export const METAS_PADRAO = [25_000, 50_000, 75_000, 100_000, 150_000, 200_000, 300_000];

export const moneyFieldSchema = z
  .string()
  .refine((value) => (parseMoneyToCents(value) ?? 0) > 0, "Informe um valor maior que zero.");

export const configurarFormSchema = z.object({
  metasMetros: z.array(z.number()).min(1, "Escolha ao menos uma meta."),
  preco: moneyFieldSchema,
  freteTipo: z.enum(FRETE_TIPO),
  formasEntrega: z.array(z.enum(FORMA_ENTREGA)).min(1, "Escolha ao menos uma forma de entrega."),
  maximo: z.string().refine((value) => !value.trim() || parseKmToMeters(value) !== null, "Informe os km ou deixe vazio."),
  diasRetroativos: z.string().regex(/^(\d{1,2}|[12]\d\d|3[0-5]\d|36[0-5])?$/, "Use de 0 a 365 dias ou deixe vazio."),
  fotoObrigatoria: z.boolean(),
  correcaoPeloParticipante: z.boolean(),
  rankingPublico: z.boolean(),
});
export type ConfigurarFormValues = z.infer<typeof configurarFormSchema>;

export const moneyToField = (cents: number) => formatMoney(cents).replace(/[^\d,]/g, "");

export function toConfigurarForm(desafio: DesafioAdmin): ConfigurarFormValues {
  const { regras } = desafio;
  return {
    metasMetros: desafio.metasMetros,
    preco: moneyToField(desafio.precoCentavos),
    freteTipo: desafio.freteTipo,
    formasEntrega: desafio.formasEntrega,
    maximo: regras.maximoPorRegistroMetros === null ? "" : formatKmValue(regras.maximoPorRegistroMetros).replace(/\./g, ""),
    diasRetroativos: regras.diasRetroativos === null ? "" : String(regras.diasRetroativos),
    fotoObrigatoria: regras.fotoObrigatoria,
    correcaoPeloParticipante: regras.correcaoPeloParticipante,
    rankingPublico: regras.rankingPublico,
  };
}

export function toConfigurarRequest(values: ConfigurarFormValues): ConfigurarDesafioRequest {
  return {
    metasMetros: values.metasMetros.toSorted((a, b) => a - b),
    precoCentavos: parseMoneyToCents(values.preco)!,
    freteTipo: values.freteTipo,
    formasEntrega: values.formasEntrega,
    regras: {
      fotoObrigatoria: values.fotoObrigatoria,
      maximoPorRegistroMetros: values.maximo.trim() ? parseKmToMeters(values.maximo) : null,
      diasRetroativos: values.diasRetroativos ? Number(values.diasRetroativos) : null,
      correcaoPeloParticipante: values.correcaoPeloParticipante,
      rankingPublico: values.rankingPublico,
    },
  };
}
