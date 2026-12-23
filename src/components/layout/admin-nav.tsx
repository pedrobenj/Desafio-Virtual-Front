"use client";

import { ChartNoAxesColumn, Flag, LayoutGrid, List } from "lucide-react";
import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SPRING } from "@/animations/reveal.animation";
import { RunnerIcon } from "@/components/brand/runner-icon";
import { AdminMenu } from "./admin-menu";
import { AdminNavItem } from "./admin-nav-item";
import { isAreaActive } from "./admin-areas";

const MAIN_AREAS = ["/admin", "/admin/inscricoes", "/admin/registrar-km", "/admin/desafios"];

export function AdminNav() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mainIndex = MAIN_AREAS.findIndex((href) => isAreaActive(href, pathname));
  const isMain = mainIndex >= 0;
  return (
    <>
      <nav
        aria-label="Administração"
        className="bg-surface fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-[#ddd9ef] px-1 pt-1.5 pb-[max(.6rem,env(safe-area-inset-bottom))] lg:hidden"
      >
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ x: `${(isMain ? mainIndex : MAIN_AREAS.length) * 100}%` }}
          transition={SPRING}
          className="absolute top-0 left-1 flex w-[calc((100%-.5rem)/5)] justify-center"
        >
          <span className="bg-cta h-1 w-9 rounded-b-full" />
        </motion.span>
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
