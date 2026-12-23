import "server-only";
import {
  moverPatrocinadorRequestSchema,
  salvarPatrocinadorRequestSchema,
} from "@/lib/validations/contract/patrocinador.schema";
import type { MockPatrocinador } from "../entities.interface";
import { all, MockHttpError, route } from "../http";
import { findOrThrow } from "../rules";
import { nextId, store } from "../store";

const byId = (id: string) => findOrThrow(store().patrocinadores, id, "Patrocinador");

const toPublico = ({ ativo: _ativo, ...patrocinador }: MockPatrocinador) => patrocinador;

/** Troca com o vizinho do mesmo nível: patrocínio e apoio aparecem em blocos separados. */
function move(patrocinador: MockPatrocinador, step: -1 | 1) {
  const list = store().patrocinadores;
  const peers = list.filter((item) => item.nivel === patrocinador.nivel);
  const neighbor = peers[peers.indexOf(patrocinador) + step];
  if (!neighbor) return;
  const from = list.indexOf(patrocinador);
  const to = list.indexOf(neighbor);
  list[from] = neighbor;
  list[to] = patrocinador;
}

export const patrocinadoresRoutes = [
  route("GET /patrocinadores", { auth: "publico" }, () =>
    all(store().patrocinadores.filter((item) => item.ativo).map(toPublico)),
  ),
  route("GET /admin/patrocinadores", { auth: "admin" }, () => all(store().patrocinadores)),
  route("POST /admin/patrocinadores", { auth: "admin", body: salvarPatrocinadorRequestSchema, status: 201 }, ({ body }) => {
    // O mock não guarda arquivo: sem endereço de logo, o site mostra o nome.
    const { logoArquivoId: _logo, ...data } = body;
    const patrocinador: MockPatrocinador = { id: nextId("pat"), logoUrl: null, ...data };
    store().patrocinadores.push(patrocinador);
    return patrocinador;
  }),
  route("PUT /admin/patrocinadores/:id", { auth: "admin", body: salvarPatrocinadorRequestSchema }, ({ params, body }) => {
    const { logoArquivoId: _logo, ...data } = body;
    return Object.assign(byId(params.id!), data);
  }),
  route("POST /admin/patrocinadores/:id/posicao", { auth: "admin", body: moverPatrocinadorRequestSchema }, ({ params, body }) => {
    move(byId(params.id!), body.direcao === "subir" ? -1 : 1);
    return all(store().patrocinadores);
  }),
  route("DELETE /admin/patrocinadores/:id", { auth: "admin", status: 204 }, ({ params }) => {
    const patrocinador = byId(params.id!);
    store().patrocinadores = store().patrocinadores.filter((item) => item !== patrocinador);
    return null;
  }),
  route("POST /admin/logos", { auth: "admin", status: 201 }, ({ body }) => {
    const file = body instanceof FormData ? body.get("arquivo") : null;
    if (!(file instanceof File) || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      throw new MockHttpError(400, "ARQUIVO_INVALIDO", "Envie uma imagem em JPG, PNG ou WEBP.");
    }
    return { id: nextId("log") };
  }),
];
