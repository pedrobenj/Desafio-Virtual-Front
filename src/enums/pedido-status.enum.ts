export const PEDIDO_STATUS = [
  "aguardando",
  "pago",
  "separado",
  "enviado",
  "entregue",
  "cancelado",
] as const;
export type PedidoStatus = (typeof PEDIDO_STATUS)[number];
export const PEDIDO_STATUS_LABEL: Record<PedidoStatus, string> = {
  aguardando: "Aguardando pagamento",
  pago: "Pago",
  separado: "Separado",
  enviado: "Enviado",
  entregue: "Entregue",
  cancelado: "Cancelado",
};
/** Etapas que aceitam vários pedidos de uma vez. Pagamento é sempre confirmado um por um. */
export const PEDIDO_LOTE_STATUS = ["separado", "enviado", "entregue"] as const;
export type PedidoLoteStatus = (typeof PEDIDO_LOTE_STATUS)[number];
export const PEDIDO_LOTE_NEXT: Partial<Record<PedidoStatus, PedidoLoteStatus>> = {
  pago: "separado",
  separado: "enviado",
  enviado: "entregue",
};
/** Caminho normal do pedido; "cancelado" fica fora dele. */
export const PEDIDO_FLOW = ["aguardando", "pago", "separado", "enviado", "entregue"] as const;
