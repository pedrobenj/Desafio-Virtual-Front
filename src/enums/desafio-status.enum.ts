export const DESAFIO_STATUS = ["em_breve", "em_andamento", "finalizado"] as const;
export type DesafioStatus = (typeof DESAFIO_STATUS)[number];
export const DESAFIO_STATUS_LABEL: Record<DesafioStatus, string> = {
  em_breve: "Em breve",
  em_andamento: "Em andamento",
  finalizado: "Finalizado",
};
