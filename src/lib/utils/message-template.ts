export interface MessageExample {
  nome: string;
  falta: string;
  desafio: string;
}

/** Troca {nome}, {falta} e {desafio}. Marcador desconhecido fica como está. */
export function fillTemplate(template: string, example: MessageExample): string {
  return template.replace(/\{(nome|falta|desafio)\}/g, (_match, key: keyof MessageExample) => example[key]);
}
