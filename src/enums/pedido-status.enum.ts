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
/** Caminho normal do pedido; "cancelado" fica fora dele. */
export const PEDIDO_FLOW = ["aguardando", "pago", "separado", "enviado", "entregue"] as const;
