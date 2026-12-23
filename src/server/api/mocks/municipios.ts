import "server-only";
import type { EnderecoCep, Municipio } from "@/types/endereco.interface";

export const MOCK_MUNICIPIOS: Municipio[] = [
  { codigoIbge: "2301000", nome: "Aquiraz", uf: "CE" },
  { codigoIbge: "2304400", nome: "Fortaleza", uf: "CE" },
  { codigoIbge: "2312908", nome: "Sobral", uf: "CE" },
  { codigoIbge: "2408102", nome: "Natal", uf: "RN" },
  { codigoIbge: "2611606", nome: "Recife", uf: "PE" },
  { codigoIbge: "3550308", nome: "São Paulo", uf: "SP" },
  { codigoIbge: "1302603", nome: "Manaus", uf: "AM" },
  { codigoIbge: "1501402", nome: "Belém", uf: "PA" },
  { codigoIbge: "2927408", nome: "Salvador", uf: "BA" },
  { codigoIbge: "2111300", nome: "São Luís", uf: "MA" },
  { codigoIbge: "5300108", nome: "Brasília", uf: "DF" },
  { codigoIbge: "5208707", nome: "Goiânia", uf: "GO" },
  { codigoIbge: "3106200", nome: "Belo Horizonte", uf: "MG" },
  { codigoIbge: "3304557", nome: "Rio de Janeiro", uf: "RJ" },
  { codigoIbge: "3509502", nome: "Campinas", uf: "SP" },
  { codigoIbge: "4106902", nome: "Curitiba", uf: "PR" },
  { codigoIbge: "4205407", nome: "Florianópolis", uf: "SC" },
  { codigoIbge: "4314902", nome: "Porto Alegre", uf: "RS" },
];

const CEPS: [cep: string, codigoIbge: string][] = [
  ["60160000", "2304400"],
  ["61700000", "2301000"],
  ["62010000", "2312908"],
  ["01310000", "3550308"],
  ["59010000", "2408102"],
  ["50010000", "2611606"],
];

/** Outros estados, para os filtros por lugar terem o que mostrar. */
export const NATIONAL_CEPS: [cep: string, codigoIbge: string][] = [
  ["69010000", "1302603"],
  ["66010000", "1501402"],
  ["40010000", "2927408"],
  ["65010000", "2111300"],
  ["70040000", "5300108"],
  ["74010000", "5208707"],
  ["30110000", "3106200"],
  ["20010000", "3304557"],
  ["13010000", "3509502"],
  ["80010000", "4106902"],
  ["88010000", "4205407"],
  ["90010000", "4314902"],
];

export const cityLabel = (municipio: Municipio) => `${municipio.nome}, ${municipio.uf}`;

export function findMunicipio(codigoIbge: string | null): Municipio | undefined {
  return MOCK_MUNICIPIOS.find((municipio) => municipio.codigoIbge === codigoIbge);
}

export function findCep(cep: string | null): EnderecoCep | undefined {
  const municipio = findMunicipio([...CEPS, ...NATIONAL_CEPS].find(([value]) => value === cep)?.[1] ?? null);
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
