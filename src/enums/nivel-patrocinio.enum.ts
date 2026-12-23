export const NIVEL_PATROCINIO = ["principal", "apoio"] as const;
export type NivelPatrocinio = (typeof NIVEL_PATROCINIO)[number];
export const NIVEL_PATROCINIO_LABEL: Record<NivelPatrocinio, string> = {
  principal: "Patrocínio",
  apoio: "Apoio",
};
