import type { FiltroInscricoes } from "@/types/admin-inscricao.interface";
import type { FiltroPedidos } from "@/types/loja.interface";
import type { FiltroParticipantes } from "@/types/participante.interface";
import type { FiltroClassificacao } from "@/types/ranking.interface";
import type { FiltroEntregas } from "@/types/resultado.interface";
import type { FiltroComprasCombo } from "@/types/venda.interface";

export const queryKeys = {
  painel: (codigo: string) => ["painel", codigo] as const,
  situacaoInscricao: (codigo: string) => ["situacao-inscricao", codigo] as const,
  situacaoCompraCombo: (codigo: string) => ["situacao-compra-combo", codigo] as const,
  situacaoPedido: (codigo: string) => ["situacao-pedido", codigo] as const,
  municipios: (uf: string) => ["municipios", uf] as const,
  rankingPublico: (slug: string, filtro: FiltroClassificacao) =>
    ["ranking-publico", slug, filtro] as const,
  admin: {
    all: ["admin"] as const,
    pendencias: ["admin", "pendencias"] as const,
    desafios: ["admin", "desafios"] as const,
    dashboard: (desafioId: string) => ["admin", "dashboard", desafioId] as const,
    inscricoes: (filtro: FiltroInscricoes) => ["admin", "inscricoes", filtro] as const,
    participantes: (filtro: FiltroParticipantes) => ["admin", "participantes", filtro] as const,
    participante: (id: string) => ["admin", "participante", id] as const,
    conferencias: ["admin", "conferencias"] as const,
    ranking: (desafioId: string, filtro: FiltroClassificacao) =>
      ["admin", "ranking", desafioId, filtro] as const,
    premiacao: (desafioId: string, filtro: FiltroClassificacao) =>
      ["admin", "premiacao", desafioId, filtro] as const,
    sorteios: (desafioId: string) => ["admin", "sorteios", desafioId] as const,
    entregas: (filtro: FiltroEntregas) => ["admin", "entregas", filtro] as const,
    patrocinadores: ["admin", "patrocinadores"] as const,
    medalhas: ["admin", "medalhas"] as const,
    combos: ["admin", "combos"] as const,
    comprasCombo: (filtro: FiltroComprasCombo) => ["admin", "compras-combo", filtro] as const,
    faturamento: (mes: string | null) => ["admin", "faturamento", mes] as const,
    produtos: ["admin", "produtos"] as const,
    pedidos: (filtro: FiltroPedidos) => ["admin", "pedidos", filtro] as const,
    publicos: (desafioId: string) => ["admin", "publicos", desafioId] as const,
    notificacoes: ["admin", "notificacoes"] as const,
    automaticas: ["admin", "automaticas"] as const,
  },
};
