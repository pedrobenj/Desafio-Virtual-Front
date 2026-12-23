export const NOTIFICACAO_AUTOMATICA = [
  "pagamento_confirmado",
  "marcos",
  "faltam_3_dias",
  "sem_registro_7_dias",
  "medalha_enviada",
] as const;
export type NotificacaoAutomatica = (typeof NOTIFICACAO_AUTOMATICA)[number];
export const NOTIFICACAO_AUTOMATICA_LABEL: Record<NotificacaoAutomatica, string> = {
  pagamento_confirmado: "Pagamento confirmado",
  marcos: "Marcos de 25, 50, 75 e 100%",
  faltam_3_dias: "Faltam 3 dias para acabar",
  sem_registro_7_dias: "Sem lançar km há 7 dias",
  medalha_enviada: "Medalha enviada",
};
