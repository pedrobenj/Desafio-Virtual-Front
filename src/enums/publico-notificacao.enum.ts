export const PUBLICO_NOTIFICACAO = [
  "todos",
  "falta_pagar",
  "sem_registro_7_dias",
  "perto_da_meta",
  "concluiram",
] as const;
export type PublicoNotificacao = (typeof PUBLICO_NOTIFICACAO)[number];
export const PUBLICO_NOTIFICACAO_LABEL: Record<PublicoNotificacao, string> = {
  todos: "Todos do desafio",
  falta_pagar: "Falta pagar",
  sem_registro_7_dias: "Sem lançar há 7 dias",
  perto_da_meta: "Perto da meta",
  concluiram: "Concluíram",
};
