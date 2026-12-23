export const SEGMENTO_PARTICIPANTE = ["todos", "voltaram", "sem_pagamento"] as const;
export type SegmentoParticipante = (typeof SEGMENTO_PARTICIPANTE)[number];
export const SEGMENTO_PARTICIPANTE_LABEL: Record<SegmentoParticipante, string> = {
  todos: "Todos",
  voltaram: "Voltaram",
  sem_pagamento: "Sem pagamento",
};
