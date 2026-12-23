import { z } from "zod";
import { DESAFIO_STATUS } from "@/enums/desafio-status.enum";
import { FORMA_ENTREGA } from "@/enums/forma-entrega.enum";
import { FRETE_TIPO } from "@/enums/frete-tipo.enum";
import { ILUSTRACAO_DESAFIO } from "@/enums/ilustracao.enum";
import { MODALIDADE } from "@/enums/modalidade.enum";
import {
  centavosSchema,
  diaSchema,
  idSchema,
  listaSchema,
  metrosPositivosSchema,
} from "./common.schema";

export const capaSchema = z.object({
  ilustracao: z.enum(ILUSTRACAO_DESAFIO),
  url: z.string().nullable(),
});

export const regrasKmSchema = z.strictObject({
  fotoObrigatoria: z.boolean(),
  maximoPorRegistroMetros: metrosPositivosSchema.nullable(),
  diasRetroativos: z.number().int().nonnegative().max(365).nullable(),
  correcaoPeloParticipante: z.boolean(),
  rankingPublico: z.boolean(),
});

export const desafioResumoSchema = z.object({
  id: idSchema,
  slug: z.string(),
  nome: z.string(),
  capa: capaSchema,
  inicio: diaSchema,
  fim: diaSchema,
  status: z.enum(DESAFIO_STATUS),
  inscricoesAbertas: z.boolean(),
  vagasTotais: z.number().int().positive().nullable(),
  vagasRestantes: z.number().int().nonnegative().nullable(),
  precoCentavos: centavosSchema,
  metasMetros: z.array(metrosPositivosSchema),
  modalidades: z.array(z.enum(MODALIDADE)),
});

export const desafioDetalheSchema = desafioResumoSchema.extend({
  descricao: z.string(),
  diasTotais: z.number().int().positive(),
  freteTipo: z.enum(FRETE_TIPO),
  formasEntrega: z.array(z.enum(FORMA_ENTREGA)),
  regras: regrasKmSchema,
});

export const desafioAdminSchema = desafioDetalheSchema.extend({
  publicado: z.boolean(),
  inscritos: z.number().int().nonnegative(),
  grupoWhatsapp: z.string().nullable(),
});

export const desafiosSchema = listaSchema(desafioResumoSchema);
export const desafiosAdminSchema = listaSchema(desafioAdminSchema);

export const salvarDesafioRequestSchema = z
  .strictObject({
    nome: z.string().trim().min(3).max(80),
    descricao: z.string().trim().max(1000),
    inicio: diaSchema,
    fim: diaSchema,
    vagasTotais: z.number().int().positive().max(100_000).nullable(),
    grupoWhatsapp: z
      .string()
      .regex(/^https:\/\/chat\.whatsapp\.com\/\S+$/, "Use um link de convite do WhatsApp.")
      .nullable(),
    capaArquivoId: idSchema.nullable(),
    modalidades: z.array(z.enum(MODALIDADE)).min(1),
    inscricoesAbertas: z.boolean(),
    publicado: z.boolean(),
  })
  .refine((desafio) => desafio.fim >= desafio.inicio, {
    path: ["fim"],
    message: "O término precisa ser depois do início.",
  });

export const configurarDesafioRequestSchema = z.strictObject({
  metasMetros: z.array(metrosPositivosSchema).min(1),
  precoCentavos: centavosSchema.min(1),
  freteTipo: z.enum(FRETE_TIPO),
  formasEntrega: z.array(z.enum(FORMA_ENTREGA)).min(1),
  regras: regrasKmSchema,
});
