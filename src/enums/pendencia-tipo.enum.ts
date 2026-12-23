/** Na ordem em que aparecem: primeiro o que envolve dinheiro e quem está esperando. */
export const PENDENCIA_TIPO = [
  "inscricoes_sem_pagar",
  "combos_sem_pagar",
  "pedidos_sem_pagar",
  "pedidos_para_separar",
  "medalhas_para_enviar",
  "cadastros_para_conferir",
  "medalhas_acabando",
  "produtos_acabando",
] as const;
export type PendenciaTipo = (typeof PENDENCIA_TIPO)[number];
export const PENDENCIA_TIPO_LABEL: Record<PendenciaTipo, string> = {
  inscricoes_sem_pagar: "Inscrições sem pagar",
  combos_sem_pagar: "Combos sem pagar",
  pedidos_sem_pagar: "Pedidos sem pagar",
  pedidos_para_separar: "Pedidos para separar",
  medalhas_para_enviar: "Medalhas para enviar",
  cadastros_para_conferir: "Cadastros para conferir",
  medalhas_acabando: "Medalhas acabando",
  produtos_acabando: "Produtos acabando",
};
