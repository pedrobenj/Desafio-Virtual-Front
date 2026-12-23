import type { Route } from "next";

export interface AdminArea {
  href: Route;
  label: string;
  /** Título da tela, quando difere do nome no menu. */
  title?: string;
}

export const ADMIN_GROUPS: { label: string; areas: AdminArea[] }[] = [
  {
    label: "Dia a dia",
    areas: [
      { href: "/admin", label: "Início", title: "Dashboard" },
      { href: "/admin/inscricoes", label: "Inscrições" },
      { href: "/admin/registrar-km", label: "Registrar km" },
    ],
  },
  {
    label: "Cadastros",
    areas: [
      { href: "/admin/desafios", label: "Desafios" },
      { href: "/admin/participantes", label: "Participantes" },
      { href: "/admin/conferencia", label: "Conferência", title: "Conferir cadastros" },
      { href: "/admin/patrocinadores", label: "Patrocinadores" },
    ],
  },
  {
    label: "Resultados",
    areas: [
      { href: "/admin/relatorios", label: "Relatórios" },
      { href: "/admin/ranking", label: "Ranking" },
      { href: "/admin/premiacao", label: "Premiação", title: "Premiação final" },
      { href: "/admin/sorteio", label: "Sorteio" },
    ],
  },
  {
    label: "Vendas",
    areas: [
      { href: "/admin/medalhas", label: "Medalhas" },
      { href: "/admin/combos", label: "Combos" },
      { href: "/admin/compras-de-combos", label: "Compras de combos" },
      { href: "/admin/faturamento", label: "Faturamento" },
      { href: "/admin/loja", label: "Loja" },
    ],
  },
  {
    label: "Comunicação",
    areas: [
      { href: "/admin/notificacoes", label: "Notificações" },
      { href: "/admin/strava", label: "Strava" },
    ],
  },
];

const AREAS = ADMIN_GROUPS.flatMap((group) => group.areas);

export function isAreaActive(href: string, pathname: string): boolean {
  return href === "/admin" ? pathname === href : pathname.startsWith(href);
}

export function areaTitle(pathname: string): string {
  if (/^\/admin\/desafios\/.+/.test(pathname)) return "Configurar desafio";
  const area = AREAS.find((item) => isAreaActive(item.href, pathname));
  return area?.title ?? area?.label ?? "Administração";
}
