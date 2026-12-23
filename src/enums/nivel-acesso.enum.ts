/** Acesso do participante: só o WhatsApp dá leitura; o código enviado dá escrita. */
export const NIVEL_ACESSO = ["leitura", "escrita"] as const;
export type NivelAcesso = (typeof NIVEL_ACESSO)[number];
