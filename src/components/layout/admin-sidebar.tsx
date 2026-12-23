"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { PAPEL_LABEL } from "@/enums/papel.enum";
import { cn } from "@/lib/utils/cn";
import type { Administrador } from "@/types/administracao.interface";
import { ADMIN_GROUPS, isAreaActive } from "./admin-areas";
import { LogoutButton } from "./logout-button";

interface AdminSidebarProps {
  admin: Administrador;
  logo: ReactNode;
}

export function AdminSidebar({ admin, logo }: AdminSidebarProps) {
  const pathname = usePathname();
  return (
    <aside className="bg-brand-dark sticky top-0 hidden h-dvh flex-col gap-5 overflow-y-auto p-5 text-white lg:flex">
      <Link href="/admin" aria-label="Início do painel">
        {logo}
      </Link>
      <nav aria-label="Administração" className="flex flex-1 flex-col gap-4">
        {ADMIN_GROUPS.map((group) => (
          <div key={group.label} className="flex flex-col">
            <span className="px-3 pb-1 text-sm font-semibold text-[#bdb8e0]">{group.label}</span>
            {group.areas.map((area) => {
              const isActive = isAreaActive(area.href, pathname);
              return (
                <Link
                  key={area.href}
                  href={area.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn("rounded-xl px-3 py-2 font-semibold", isActive ? "bg-highlight text-brand-dark" : "hover:bg-white/10")}
                >
                  {area.label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="flex flex-col gap-2">
        <p className="px-1 text-[15px]">
          {admin.nome}
          <span className="block text-[#bdb8e0]">{PAPEL_LABEL[admin.papel]}</span>
        </p>
        <Link href="/" className="flex min-h-11 items-center rounded-xl px-1 font-semibold hover:underline">
          Ver o site
        </Link>
        <LogoutButton className="border-[#6a63a8] bg-transparent text-white" />
      </div>
    </aside>
  );
}
