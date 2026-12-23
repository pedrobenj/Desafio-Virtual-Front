import "server-only";
import type { EnderecoCep, Municipio } from "@/types/endereco.interface";

export const MOCK_MUNICIPIOS: Municipio[] = [
  { codigoIbge: "2301000", nome: "Aquiraz", uf: "CE" },
  { codigoIbge: "2304400", nome: "Fortaleza", uf: "CE" },
  { codigoIbge: "2312908", nome: "Sobral", uf: "CE" },
  { codigoIbge: "2408102", nome: "Natal", uf: "RN" },
  { codigoIbge: "2611606", nome: "Recife", uf: "PE" },
  { codigoIbge: "3550308", nome: "São Paulo", uf: "SP" },
];

const CEPS: [cep: string, codigoIbge: string][] = [
  ["60160000", "2304400"],
  ["61700000", "2301000"],
  ["62010000", "2312908"],
  ["01310000", "3550308"],
  ["59010000", "2408102"],
  ["50010000", "2611606"],
];

export const cityLabel = (municipio: Municipio) => `${municipio.nome}, ${municipio.uf}`;

export function findMunicipio(codigoIbge: string | null): Municipio | undefined {
  return MOCK_MUNICIPIOS.find((municipio) => municipio.codigoIbge === codigoIbge);
}

export function findCep(cep: string | null): EnderecoCep | undefined {
  const municipio = findMunicipio(CEPS.find(([value]) => value === cep)?.[1] ?? null);
  if (!municipio || !cep) return undefined;
  return {
    cep,
    logradouro: "Rua de Exemplo",
    bairro: "Centro",
    cidade: municipio.nome,
    uf: municipio.uf,
    codigoIbge: municipio.codigoIbge,
  };
}

export const MOCK_CEPS = CEPS.map(([cep]) => cep);
