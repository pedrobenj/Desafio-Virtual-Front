import "server-only";
import {
  consultaRequestSchema,
  registrarKmRequestSchema,
  validarCodigoRequestSchema,
} from "@/lib/validations/contract/painel.schema";
import type { MarcoPercentual } from "@/types/painel.interface";
import { mockInstant } from "../clock";
import type { MockInscricao, MockRegistro } from "../entities.interface";
import { MockHttpError, notFound, route, ruleError, type MockContext } from "../http";
import { publicName, assertRun, desafioById, fireMilestones, maskWhatsapp } from "../rules";
import { toPainelDetalhe, toPainelInscricao } from "../presenters";
import { DEMO_CODIGO } from "../seed";
import { createParticipantSession } from "../session";
import { nextId, store } from "../store";

const UNKNOWN = "nenhum";

function ownInscricao({ params, participanteId }: MockContext): MockInscricao {
  const inscricao = store().inscricoes.find(
    (item) => item.codigo === params.codigo && item.participanteId === participanteId,
  );
  if (!inscricao) throw notFound("Código de inscrição");
  return inscricao;
}

function ownRun({ params, participanteId }: MockContext, excluido: boolean) {
  const db = store();
  const registro = db.registros.find((item) => item.id === params.id && item.excluido === excluido);
  const inscricao = db.inscricoes.find(
    (item) => item.id === registro?.inscricaoId && item.participanteId === participanteId,
  );
  if (!registro || !inscricao) throw notFound("Registro");
  if (!desafioById(inscricao.desafioId).regras.correcaoPeloParticipante) {
    throw ruleError("CORRECAO_DESLIGADA", "Neste desafio, a correção é feita pelo organizador.");
  }
  return { registro, inscricao };
}

const result = (registro: MockRegistro, inscricao: MockInscricao, marcosNovos: MarcoPercentual[]) => ({
  registroId: registro.id,
  marcosNovos,
  painel: toPainelDetalhe(inscricao, "escrita"),
});

export const painelRoutes = [
  // Responde igual para número que não existe: quem consulta não descobre nada por aqui.
  route("POST /consultas", { auth: "publico", body: consultaRequestSchema }, ({ body }) => {
    const participante = store().participantes.find((item) => item.whatsapp === body.whatsapp);
    return createParticipantSession(participante?.id ?? UNKNOWN, "leitura");
  }),

  route("POST /consultas/codigos", { auth: "leitura", status: 202 }, ({ participanteId }) => {
    const participante = store().participantes.find((item) => item.id === participanteId);
    return {
      destinoMascarado: participante ? maskWhatsapp(participante.whatsapp) : "seu WhatsApp",
      expiraEm: mockInstant(10),
    };
  }),

  route(
    "POST /consultas/codigos/validacao",
    { auth: "leitura", body: validarCodigoRequestSchema },
    ({ body, participanteId }) => {
      if (participanteId === UNKNOWN || body.codigo !== DEMO_CODIGO) {
        throw ruleError("CODIGO_INVALIDO", "Código errado ou vencido.");
      }
      return createParticipantSession(participanteId, "escrita");
    },
  ),

  route("GET /painel", { auth: "leitura" }, ({ participanteId, nivelAcesso }) => {
    const db = store();
    const participante = db.participantes.find((item) => item.id === participanteId);
    return {
      participante: participante
        ? {
            nome: nivelAcesso === "escrita" ? participante.nome : publicName(participante.nome),
            whatsappMascarado: maskWhatsapp(participante.whatsapp),
          }
        : null,
      nivelAcesso,
      inscricoes: db.inscricoes
        .filter((item) => item.participanteId === participanteId)
        .map(toPainelInscricao)
        .sort((a, b) => b.desafio.inicio.localeCompare(a.desafio.inicio)),
    };
  }),

  route("GET /painel/inscricoes/:codigo", { auth: "leitura" }, (context) =>
    toPainelDetalhe(ownInscricao(context), context.nivelAcesso),
  ),

  route("POST /painel/fotos", { auth: "escrita", status: 201 }, ({ body }) => {
    const file = body instanceof FormData ? body.get("arquivo") : null;
    if (!(file instanceof File) || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      throw new MockHttpError(400, "ARQUIVO_INVALIDO", "Envie uma foto em JPG, PNG ou WEBP.");
    }
    return { id: nextId("fot") };
  }),

  route(
    "POST /painel/inscricoes/:codigo/registros",
    { auth: "escrita", body: registrarKmRequestSchema, status: 201 },
    (context) => {
      const { body } = context;
      const inscricao = ownInscricao(context);
      assertRun(inscricao, body, false);
      if (desafioById(inscricao.desafioId).regras.fotoObrigatoria && !body.fotoId) {
        throw ruleError("FOTO_OBRIGATORIA", "Este desafio pede uma foto do treino.");
      }
      const registro: MockRegistro = {
        id: nextId("reg"),
        inscricaoId: inscricao.id,
        data: body.data,
        distanciaMetros: body.distanciaMetros,
        observacao: body.observacao,
        temFoto: body.fotoId !== null,
        criadoEm: mockInstant(),
        excluido: false,
        autor: null,
        motivo: null,
      };
      store().registros.push(registro);
      return result(registro, inscricao, fireMilestones(inscricao));
    },
  ),

  route(
    "PATCH /painel/registros/:id",
    { auth: "escrita", body: registrarKmRequestSchema },
    (context) => {
      const { registro, inscricao } = ownRun(context, false);
      const { data, distanciaMetros, observacao, fotoId } = context.body;
      assertRun(inscricao, context.body, false);
      Object.assign(registro, { data, distanciaMetros, observacao, temFoto: registro.temFoto || fotoId !== null });
      return result(registro, inscricao, fireMilestones(inscricao));
    },
  ),

  route("DELETE /painel/registros/:id", { auth: "escrita" }, (context) => {
    const { registro, inscricao } = ownRun(context, false);
    registro.excluido = true;
    return result(registro, inscricao, []);
  }),

  route("POST /painel/registros/:id/restauracao", { auth: "escrita" }, (context) => {
    const { registro, inscricao } = ownRun(context, true);
    registro.excluido = false;
    return result(registro, inscricao, fireMilestones(inscricao));
  }),
];
