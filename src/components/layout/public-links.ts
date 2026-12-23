import { Flag, ShoppingBag, type LucideIcon } from "lucide-react";
import type { ComponentType } from "react";
import { RunnerIcon } from "@/components/brand/runner-icon";

interface PublicLink {
  href: string;
  label: string;
  icon: LucideIcon | ComponentType<{ className?: string }>;
  /** Começos de rota que acendem este item. */
  match: string[];
}

export const PUBLIC_LINKS: PublicLink[] = [
  { href: "/", label: "Desafios", icon: Flag, match: ["/desafios", "/inscricao", "/combos"] },
  { href: "/painel", label: "Meu desafio", icon: RunnerIcon, match: ["/painel", "/consulta"] },
  { href: "/loja", label: "Loja", icon: ShoppingBag, match: ["/loja"] },
];

export function isLinkActive(link: PublicLink, pathname: string): boolean {
  return pathname === link.href || link.match.some((prefix) => pathname.startsWith(prefix));
}
