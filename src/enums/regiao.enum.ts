export const REGIAO = ["norte", "nordeste", "centro_oeste", "sudeste", "sul"] as const;
export type Regiao = (typeof REGIAO)[number];
export const REGIAO_LABEL: Record<Regiao, string> = {
  norte: "Norte",
  nordeste: "Nordeste",
  centro_oeste: "Centro-Oeste",
  sudeste: "Sudeste",
  sul: "Sul",
};
