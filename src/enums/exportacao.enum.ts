export const EXPORTACAO_TIPO = [
  "inscricoes",
  "participantes",
  "registros",
  "entregas",
  "faturamento",
  "pedidos",
] as const;
export type ExportacaoTipo = (typeof EXPORTACAO_TIPO)[number];
export const EXPORTACAO_FORMATO = ["xlsx", "csv", "pdf"] as const;
export type ExportacaoFormato = (typeof EXPORTACAO_FORMATO)[number];
export const EXPORTACAO_FORMATO_LABEL: Record<ExportacaoFormato, string> = {
  xlsx: "Excel",
  csv: "CSV",
  pdf: "PDF",
};
export const INSCRICAO_COLUNA = [
  "codigo",
  "nome",
  "whatsapp",
  "cidade",
  "desafio",
  "meta",
  "valor",
  "data",
  "status",
] as const;
export type InscricaoColuna = (typeof INSCRICAO_COLUNA)[number];
export const INSCRICAO_COLUNA_LABEL: Record<InscricaoColuna, string> = {
  codigo: "Nº",
  nome: "Nome",
  whatsapp: "WhatsApp",
  cidade: "Cidade",
  desafio: "Desafio",
  meta: "Meta",
  valor: "Valor",
  data: "Data",
  status: "Status",
};
