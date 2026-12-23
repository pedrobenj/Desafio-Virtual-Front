export const SITUACAO_PARTICIPACAO = ["ativo", "concluido", "cancelado"] as const;
export type SituacaoParticipacao = (typeof SITUACAO_PARTICIPACAO)[number];
export const SITUACAO_PARTICIPACAO_LABEL: Record<SituacaoParticipacao, string> = {
  ativo: "Ativo",
  concluido: "Concluído",
  cancelado: "Cancelado",
};
