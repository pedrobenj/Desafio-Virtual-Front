import "server-only";
import {
  configurarDesafioRequestSchema,
  salvarDesafioRequestSchema,
} from "@/lib/validations/contract/desafio.schema";
import { addDays, daysBetween, minDay, MOCK_TODAY } from "../clock";
import type { MockDesafio } from "../entities.interface";
import { all, conflict, MockHttpError, route } from "../http";
import { toDesafioAdmin, totalDistance } from "../presenters";
import { desafioById, distanceOf, isActive, isCompleted, runsOf } from "../rules";
import { nextId, store } from "../store";

function slugFor(nome: string, id: string): string {
  const base = nome
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/^desafio\s+/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const slug = base || "desafio";
  return store().desafios.some((item) => item.slug === slug && item.id !== id) ? `${slug}-${id.slice(-4)}` : slug;
}

const round1 = (value: number) => Math.round(value * 10) / 10;

export const desafiosRoutes = [
  route("GET /admin/desafios", { auth: "admin" }, () => all(store().desafios.map(toDesafioAdmin))),

  route(
    "POST /admin/desafios",
    { auth: "admin", body: salvarDesafioRequestSchema, status: 201 },
    ({ body }) => {
      const { capaArquivoId: _cover, ...data } = body;
      const id = nextId("des");
      const desafio: MockDesafio = {
        ...data,
        id,
        slug: slugFor(body.nome, id),
        ilustracao: "raio",
        metasMetros: [25, 50, 75, 100, 150, 200, 300].map((km) => km * 1000),
        precoCentavos: 4999,
        freteTipo: "a_definir",
        formasEntrega: ["correios"],
        regras: {
          fotoObrigatoria: false,
          maximoPorRegistroMetros: null,
          diasRetroativos: null,
          correcaoPeloParticipante: true,
          rankingPublico: true,
        },
        medalha: { produzidas: 0, precoCentavos: 2990, vendaAvulsa: false },
      };
      store().desafios.unshift(desafio);
      return toDesafioAdmin(desafio);
    },
  ),

  route("POST /admin/capas", { auth: "admin", status: 201 }, ({ body }) => {
    const file = body instanceof FormData ? body.get("arquivo") : null;
    if (!(file instanceof File) || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      throw new MockHttpError(400, "ARQUIVO_INVALIDO", "Envie uma imagem em JPG, PNG ou WEBP.");
    }
    return { id: nextId("cap") };
  }),

  route(
    "PATCH /admin/desafios/:id",
    { auth: "admin", body: salvarDesafioRequestSchema },
    ({ params, body }) => {
      const desafio = desafioById(params.id!);
      const { capaArquivoId: _cover, ...data } = body;
      Object.assign(desafio, data);
      return toDesafioAdmin(desafio);
    },
  ),

  route("DELETE /admin/desafios/:id", { auth: "admin", status: 204 }, ({ params }) => {
    const db = store();
    const desafio = desafioById(params.id!);
    if (db.inscricoes.some((item) => item.desafioId === desafio.id)) {
      throw conflict("Este desafio tem inscrições. Feche as inscrições em vez de excluir.");
    }
    db.desafios = db.desafios.filter((item) => item.id !== desafio.id);
    return null;
  }),

  route(
    "PUT /admin/desafios/:id/configuracao",
    { auth: "admin", body: configurarDesafioRequestSchema },
    ({ params, body }) => {
      const desafio = desafioById(params.id!);
      Object.assign(desafio, body);
      return toDesafioAdmin(desafio);
    },
  ),

  route("GET /admin/desafios/:id/dashboard", { auth: "admin" }, ({ params }) => {
    const desafio = desafioById(params.id!);
    const items = store().inscricoes.filter((item) => item.desafioId === desafio.id);
    const active = items.filter(isActive);
    const distanciaMetros = totalDistance(active);
    const metaTotalMetros = active.reduce((sum, item) => sum + item.metaMetros, 0);
    const ratios = active.map((item) => Math.min(1, distanceOf(item) / item.metaMetros));
    const byDay = new Map<string, number>();
    for (const run of active.flatMap((item) => runsOf(item.id))) {
      byDay.set(run.data, (byDay.get(run.data) ?? 0) + run.distanciaMetros);
    }
    const last = minDay(desafio.fim, MOCK_TODAY);
    const days = Math.max(0, daysBetween(desafio.inicio, last) + 1);
    return {
      desafio: { id: desafio.id, nome: desafio.nome },
      distanciaMetros,
      metaTotalMetros,
      percentualTotal: metaTotalMetros ? Math.min(100, round1((distanciaMetros / metaTotalMetros) * 100)) : 0,
      inscricoes: items.length,
      pagas: items.filter((item) => item.status === "pago").length,
      concluidas: active.filter(isCompleted).length,
      percentualMedio: ratios.length
        ? round1((ratios.reduce((sum, value) => sum + value, 0) / ratios.length) * 100)
        : 0,
      kmPorDia: Array.from({ length: days }, (_, index) => {
        const data = addDays(desafio.inicio, index);
        return { data, distanciaMetros: byDay.get(data) ?? 0 };
      }),
      participantesPorMeta: desafio.metasMetros.map((metaMetros) => ({
        metaMetros,
        quantidade: active.filter((item) => item.metaMetros === metaMetros).length,
      })),
    };
  }),
];
