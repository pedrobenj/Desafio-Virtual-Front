export const CONFERENCIA_TIPO = [
  "cidade_diverge_do_cep",
  "sem_cep",
  "nome_incompleto",
  "possivel_duplicado",
] as const;
export type ConferenciaTipo = (typeof CONFERENCIA_TIPO)[number];
export const CONFERENCIA_TIPO_LABEL: Record<ConferenciaTipo, string> = {
  cidade_diverge_do_cep: "Cidade não bate com o CEP",
  sem_cep: "Sem CEP",
  nome_incompleto: "Nome incompleto",
  possivel_duplicado: "Pode ser a mesma pessoa",
};
