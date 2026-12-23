"use client";

import { ChartNoAxesColumn, Flag, LayoutGrid, List } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { RunnerIcon } from "@/components/brand/runner-icon";
import { AdminMenu } from "./admin-menu";
import { AdminNavItem } from "./admin-nav-item";
import { isAreaActive } from "./admin-areas";

export function AdminNav() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMain = ["/admin", "/admin/inscricoes", "/admin/registrar-km", "/admin/desafios"].some((href) => isAreaActive(href, pathname));
  return (
    <>
      <nav
        aria-label="Administração"
        className="bg-surface fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-[#ddd9ef] px-1 pt-1.5 pb-[max(.6rem,env(safe-area-inset-bottom))] lg:hidden"
      >
        <AdminNavItem href="/admin" label="Início" icon={ChartNoAxesColumn} />
        <AdminNavItem href="/admin/inscricoes" label="Inscrições" icon={List} />
        <AdminNavItem href="/admin/registrar-km" label="Lançar km" icon={RunnerIcon} isRaised />
        <AdminNavItem href="/admin/desafios" label="Desafios" icon={Flag} />
        <AdminNavItem label="Mais" icon={LayoutGrid} isActive={!isMain} onClick={() => setIsMenuOpen(true)} />
      </nav>
      <AdminMenu open={isMenuOpen} onOpenChange={setIsMenuOpen} />
    </>
  );
}
