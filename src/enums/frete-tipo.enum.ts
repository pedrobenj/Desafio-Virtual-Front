export const FRETE_TIPO = ["a_definir", "incluso", "a_parte"] as const;
export type FreteTipo = (typeof FRETE_TIPO)[number];
export const FRETE_TIPO_LABEL: Record<FreteTipo, string> = {
  a_definir: "A definir",
  incluso: "Incluso no valor",
  a_parte: "Cobrado à parte",
};
