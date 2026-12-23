import "server-only";
import { PEDIDO_STATUS_LABEL } from "@/enums/pedido-status.enum";
import { ENTREGA_STATUS_LABEL } from "@/enums/entrega-status.enum";
import { INSCRICAO_COLUNA, INSCRICAO_COLUNA_LABEL, type InscricaoColuna } from "@/enums/exportacao.enum";
import { INSCRICAO_STATUS_LABEL } from "@/enums/inscricao-status.enum";
import { SITUACAO_PARTICIPACAO_LABEL } from "@/enums/situacao-participacao.enum";
import { formatDay, formatKmValue, formatMoney, formatPhone } from "@/lib/utils/format";
import { filtroInscricoesSchema } from "@/lib/validations/contract/admin-inscricao.schema";
import { exportacaoRequestSchema } from "@/lib/validations/contract/exportacao.schema";
import { filtroPedidosSchema } from "@/lib/validations/contract/loja.schema";
import { filtroEntregasSchema } from "@/lib/validations/contract/resultado.schema";
import type { ExportacaoRequest } from "@/types/exportacao.interface";
import type { MockInscricao } from "../entities.interface";
import { MockHttpError, route } from "../http";
import { desafioById, isActive, participanteById, progressOf, runsOf, situationOf } from "../rules";
import { store } from "../store";
import { filterInscricoes } from "./inscricoes";
import { listEntregas } from "./resultados";
import { listPedidos, payments } from "./vendas";

type Table = string[][];

const COLUMN: Record<InscricaoColuna, (item: MockInscricao) => string> = {
  codigo: (item) => item.codigo,
  nome: (item) => participanteById(item.participanteId).nome,
  whatsapp: (item) => formatPhone(participanteById(item.participanteId).whatsapp),
  cidade: (item) => participanteById(item.participanteId).cidade,
  desafio: (item) => desafioById(item.desafioId).nome,
  meta: (item) => formatKmValue(item.metaMetros),
  valor: (item) => formatMoney(item.valorCentavos),
  data: (item) => formatDay(item.data),
  status: (item) => INSCRICAO_STATUS_LABEL[item.status],
};

function parseFilter<T>(schema: { safeParse: (value: unknown) => { success: boolean; data?: T } }, value: unknown): T {
  const parsed = schema.safeParse(value);
  if (!parsed.success) throw new MockHttpError(400, "VALIDACAO", "Filtro inválido.");
  return parsed.data as T;
}

function buildTable(request: ExportacaoRequest): Table {
  const filtros = request.filtros ?? {};
  const active = () =>
    store().inscricoes.filter((item) => (!request.desafioId || item.desafioId === request.desafioId) && isActive(item));
  switch (request.tipo) {
    case "inscricoes": {
      const columns = request.colunas ?? [...INSCRICAO_COLUNA];
      const items = filterInscricoes(parseFilter(filtroInscricoesSchema, { ...filtros, desafioId: request.desafioId }));
      return [columns.map((key) => INSCRICAO_COLUNA_LABEL[key]), ...items.map((item) => columns.map((key) => COLUMN[key](item)))];
    }
    case "participantes":
      return [
        ["Nome", "WhatsApp", "Cidade", "Meta (km)", "Realizado (km)", "Restante (km)", "Percentual", "Situação"],
        ...active().map((item) => {
          const progress = progressOf(item);
          return [COLUMN.nome(item), COLUMN.whatsapp(item), COLUMN.cidade(item), COLUMN.meta(item), formatKmValue(progress.distanciaMetros), formatKmValue(progress.restanteMetros), `${progress.percentual}%`, SITUACAO_PARTICIPACAO_LABEL[situationOf(item)]];
        }),
      ];
    case "registros":
      return [
        ["Nome", "Data", "Km", "Observação", "Lançado por", "Motivo"],
        ...active().flatMap((item) =>
          runsOf(item.id).map((run) => [COLUMN.nome(item), formatDay(run.data), formatKmValue(run.distanciaMetros), run.observacao ?? "", run.autor ?? "Participante", run.motivo ?? ""]),
        ),
      ];
    case "entregas": {
      const { items } = listEntregas({ ...parseFilter(filtroEntregasSchema, filtros), desafioId: request.desafioId });
      return [
        ["Cidade", "UF", "Nome", "Desafio", "Meta (km)", "Realizado (km)", "Situação", "Entrega"],
        ...items.map((item) => [item.cidade, item.uf, item.participanteNome, item.desafioNome, formatKmValue(item.metaMetros), formatKmValue(item.distanciaMetros), SITUACAO_PARTICIPACAO_LABEL[item.situacao], ENTREGA_STATUS_LABEL[item.status]]),
      ];
    }
    case "pedidos":
      return [
        ["Pedido", "Data", "Nome", "Cidade", "Itens", "Valor", "Etapa"],
        ...listPedidos(parseFilter(filtroPedidosSchema, filtros)).items.map((item) => [
          item.codigo,
          formatDay(item.data),
          item.participanteNome,
          item.cidade,
          item.itens.map(({ nome, quantidade }) => `${quantidade} x ${nome}`).join(", "),
          formatMoney(item.totalCentavos),
          PEDIDO_STATUS_LABEL[item.status],
        ]),
      ];
    case "faturamento": {
      const mes = typeof filtros.mes === "string" ? filtros.mes : "";
      return [
        ["Data", "Origem", "Forma", "Valor"],
        ...payments().filter((item) => item.data.startsWith(mes)).map((item) => [formatDay(item.data), item.origem, item.forma, formatMoney(item.valor)]),
      ];
    }
  }
}

/** Texto que começa com = + - @ viraria fórmula ao abrir a planilha. */
export function neutralizeCell(value: string): string {
  return /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
}

function toCsv(table: Table): string {
  const cell = (value: string) => `"${neutralizeCell(value).replace(/"/g, '""')}"`;
  return `\uFEFF${table.map((row) => row.map(cell).join(";")).join("\r\n")}`;
}

/** PDF mínimo, só texto: o relatório com a marca é responsabilidade do back. */
function toPdf(table: Table): Uint8Array {
  const escape = (text: string) => text.replace(/[\\()]/g, "\\$&").replace(/[^\x20-\xff]/g, "?");
  const lines = table.map((row) => row.join("  |  ").slice(0, 130));
  const chunks = Array.from({ length: Math.ceil(lines.length / 50) }, (_, index) => lines.slice(index * 50, index * 50 + 50));
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    `<< /Type /Pages /Count ${chunks.length} /Kids [${chunks.map((_, index) => `${4 + index * 2} 0 R`).join(" ")}] >>`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    ...chunks.flatMap((chunk, index) => {
      const text = `BT /F1 9 Tf 14 TL 36 800 Td ${chunk.map((line) => `(${escape(line)}) Tj T*`).join(" ")} ET`;
      return [
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents ${5 + index * 2} 0 R /Resources << /Font << /F1 3 0 R >> >> >>`,
        `<< /Length ${text.length} >>\nstream\n${text}\nendstream`,
      ];
    }),
  ];
  let body = "%PDF-1.4\n";
  const offsets = objects.map((object, index) => {
    const offset = body.length;
    body += `${index + 1} 0 obj\n${object}\nendobj\n`;
    return offset;
  });
  const xref = body.length;
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("")}`;
  body += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Uint8Array(Buffer.from(body, "latin1"));
}

export const exportacoesRoutes = [
  route("POST /admin/exportacoes", { auth: "admin", body: exportacaoRequestSchema }, ({ body }) => {
    const table = buildTable(body);
    const isPdf = body.formato === "pdf";
    // O mock entrega CSV também para "xlsx"; o arquivo do Excel é gerado no back.
    return new Response(isPdf ? Buffer.from(toPdf(table)) : toCsv(table), {
      headers: {
        "Content-Type": isPdf ? "application/pdf" : "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${body.tipo}.${isPdf ? "pdf" : "csv"}"`,
      },
    });
  }),
];
