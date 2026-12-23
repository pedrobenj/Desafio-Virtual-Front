import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import { enderecoCepSchema, municipiosSchema } from "@/lib/validations/contract/endereco.schema";
import { desafioDetalheSchema, desafiosSchema } from "@/lib/validations/contract/desafio.schema";
import { inscricaoPublicaSchema } from "@/lib/validations/contract/inscricao.schema";
import { combosPublicosSchema, compraComboPublicaSchema } from "@/lib/validations/contract/combo-publico.schema";
import { pedidoPublicoSchema, vitrineSchema } from "@/lib/validations/contract/loja.schema";
import { organizadorSchema } from "@/lib/validations/contract/organizador.schema";
import { patrocinadoresSchema } from "@/lib/validations/contract/patrocinador.schema";
import { rankingSchema } from "@/lib/validations/contract/ranking.schema";
import type { DesafioDetalhe } from "@/types/desafio.interface";
import type { ComprarComboRequest } from "@/types/combo-publico.interface";
import type { CriarInscricaoRequest } from "@/types/inscricao.interface";
import type { CriarPedidoRequest } from "@/types/loja.interface";
import type { FiltroClassificacao } from "@/types/ranking.interface";
import { apiRequest } from "../api-client";
import { ApiError } from "../api-error";

export const DESAFIOS_TAG = "desafios";
export const ORGANIZADOR_TAG = "organizador";
export const COMBOS_TAG = "combos";
export const PATROCINADORES_TAG = "patrocinadores";

const segment = encodeURIComponent;

async function cachedOrganizador() {
  "use cache";
  cacheTag(ORGANIZADOR_TAG);
  cacheLife("hours");
  return apiRequest({ path: "/organizador", schema: organizadorSchema, shared: true });
}

async function cachedPatrocinadores() {
  "use cache";
  cacheTag(PATROCINADORES_TAG);
  cacheLife("hours");
  return apiRequest({ path: "/patrocinadores", schema: patrocinadoresSchema, shared: true });
}

/** Depende também dos desafios: um deles fechado tira o combo de venda. */
async function cachedCombos() {
  "use cache";
  cacheTag(COMBOS_TAG, DESAFIOS_TAG);
  cacheLife("minutes");
  return apiRequest({ path: "/combos", schema: combosPublicosSchema, shared: true });
}

async function cachedDesafios() {
  "use cache";
  cacheTag(DESAFIOS_TAG);
  cacheLife("minutes");
  return apiRequest({ path: "/desafios", schema: desafiosSchema, shared: true });
}

/** Erro não atravessa `use cache` com a classe original, então o 404 volta como `null`. */
async function cachedDesafio(slug: string): Promise<DesafioDetalhe | null> {
  "use cache";
  cacheTag(DESAFIOS_TAG);
  cacheLife("minutes");
  try {
    return await apiRequest({
      path: `/desafios/${segment(slug)}`,
      schema: desafioDetalheSchema,
      shared: true,
    });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

// `connection()` tira a leitura do build: a API não precisa estar no ar para compilar.
export async function getOrganizador() {
  await connection();
  return cachedOrganizador();
}
export async function listPatrocinadores() {
  await connection();
  return cachedPatrocinadores();
}
export async function listCombos() {
  await connection();
  return cachedCombos();
}
export async function listDesafios() {
  await connection();
  return cachedDesafios();
}
export async function getDesafio(slug: string) {
  await connection();
  return cachedDesafio(slug);
}

export const getRankingPublico = (slug: string, query: FiltroClassificacao) =>
  apiRequest({ path: `/desafios/${segment(slug)}/ranking`, query, schema: rankingSchema });

export const getEnderecoPorCep = (cep: string) =>
  apiRequest({ path: `/ceps/${segment(cep)}`, schema: enderecoCepSchema });

export const listMunicipios = (uf: string) =>
  apiRequest({ path: "/municipios", query: { uf }, schema: municipiosSchema });

export const createInscricao = (body: CriarInscricaoRequest, idempotencyKey: string) =>
  apiRequest({ method: "POST", path: "/inscricoes", body, idempotencyKey, schema: inscricaoPublicaSchema });

export const getInscricaoPublica = (codigo: string) =>
  apiRequest({ path: `/inscricoes/${segment(codigo)}`, schema: inscricaoPublicaSchema });

export const buyCombo = (id: string, body: ComprarComboRequest, idempotencyKey: string) =>
  apiRequest({ method: "POST", path: `/combos/${segment(id)}/compras`, body, idempotencyKey, schema: compraComboPublicaSchema });

export const getCompraComboPublica = (codigo: string) =>
  apiRequest({ path: `/compras-combos/${segment(codigo)}`, schema: compraComboPublicaSchema });

export const listVitrine = () => apiRequest({ path: "/loja/produtos", schema: vitrineSchema });

export const createPedido = (body: CriarPedidoRequest, idempotencyKey: string) =>
  apiRequest({ method: "POST", path: "/loja/pedidos", body, idempotencyKey, schema: pedidoPublicoSchema });

export const getPedidoPublico = (codigo: string) =>
  apiRequest({ path: `/loja/pedidos/${segment(codigo)}`, schema: pedidoPublicoSchema });

/** Só existem no mock (fora do contrato). */
export const simulateInscricaoPayment = (codigo: string) =>
  apiRequest({ method: "POST", path: `/simulacao/inscricoes/${segment(codigo)}/pagamento`, schema: inscricaoPublicaSchema });
export const simulatePedidoPayment = (codigo: string) =>
  apiRequest({ method: "POST", path: `/simulacao/pedidos/${segment(codigo)}/pagamento`, schema: pedidoPublicoSchema });
export const simulateCompraComboPayment = (codigo: string) =>
  apiRequest({ method: "POST", path: `/simulacao/compras-combos/${segment(codigo)}/pagamento`, schema: compraComboPublicaSchema });
