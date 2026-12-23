import type { Regiao } from "@/enums/regiao.enum";

const ESTADOS: Record<string, { nome: string; regiao: Regiao }> = {
  AC: { nome: "Acre", regiao: "norte" },
  AL: { nome: "Alagoas", regiao: "nordeste" },
  AP: { nome: "Amapá", regiao: "norte" },
  AM: { nome: "Amazonas", regiao: "norte" },
  BA: { nome: "Bahia", regiao: "nordeste" },
  CE: { nome: "Ceará", regiao: "nordeste" },
  DF: { nome: "Distrito Federal", regiao: "centro_oeste" },
  ES: { nome: "Espírito Santo", regiao: "sudeste" },
  GO: { nome: "Goiás", regiao: "centro_oeste" },
  MA: { nome: "Maranhão", regiao: "nordeste" },
  MT: { nome: "Mato Grosso", regiao: "centro_oeste" },
  MS: { nome: "Mato Grosso do Sul", regiao: "centro_oeste" },
  MG: { nome: "Minas Gerais", regiao: "sudeste" },
  PA: { nome: "Pará", regiao: "norte" },
  PB: { nome: "Paraíba", regiao: "nordeste" },
  PR: { nome: "Paraná", regiao: "sul" },
  PE: { nome: "Pernambuco", regiao: "nordeste" },
  PI: { nome: "Piauí", regiao: "nordeste" },
  RJ: { nome: "Rio de Janeiro", regiao: "sudeste" },
  RN: { nome: "Rio Grande do Norte", regiao: "nordeste" },
  RS: { nome: "Rio Grande do Sul", regiao: "sul" },
  RO: { nome: "Rondônia", regiao: "norte" },
  RR: { nome: "Roraima", regiao: "norte" },
  SC: { nome: "Santa Catarina", regiao: "sul" },
  SP: { nome: "São Paulo", regiao: "sudeste" },
  SE: { nome: "Sergipe", regiao: "nordeste" },
  TO: { nome: "Tocantins", regiao: "norte" },
};

export const UF_OPTIONS = Object.keys(ESTADOS)
  .sort()
  .map((uf) => ({ value: uf, label: uf }));

export const ufName = (uf: string) => ESTADOS[uf]?.nome ?? uf;
export const regiaoOf = (uf: string): Regiao | undefined => ESTADOS[uf]?.regiao;

/** Os 27 estados, por extenso e em ordem alfabética, ou só os de uma região. */
export function estadoOptions(regiao?: Regiao) {
  return Object.entries(ESTADOS)
    .filter(([, estado]) => !regiao || estado.regiao === regiao)
    .map(([value, estado]) => ({ value, label: estado.nome }))
    .sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));
}
