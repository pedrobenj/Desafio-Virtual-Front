export const ENTREGA_STATUS = ["pendente", "separada", "enviada", "entregue"] as const;
export type EntregaStatus = (typeof ENTREGA_STATUS)[number];
export const ENTREGA_STATUS_LABEL: Record<EntregaStatus, string> = {
  pendente: "Pendente",
  separada: "Separada",
  enviada: "Enviada",
  entregue: "Entregue",
};
/** Para onde vão várias medalhas de uma vez. A retirada em mãos passa de separada para entregue. */
export const ENTREGA_LOTE_NEXT: Record<EntregaStatus, EntregaStatus[]> = {
  pendente: ["separada"],
  separada: ["enviada", "entregue"],
  enviada: ["entregue"],
  entregue: [],
};
