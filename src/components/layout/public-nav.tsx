"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import { isLinkActive, PUBLIC_LINKS } from "./public-links";

export function PublicNav() {
  const pathname = usePathname();
  // Na inscrição a tela é só do formulário.
  if (pathname.endsWith("/inscricao")) return null;
  return (
    <nav
      aria-label="Principal"
      className="bg-night-deep fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 px-3 pt-2 pb-[max(.75rem,env(safe-area-inset-bottom))] md:hidden"
    >
      {PUBLIC_LINKS.map((link) => {
        const isActive = isLinkActive(link, pathname);
        const Icon = link.icon;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={cn("flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-sm font-semibold", isActive ? "text-highlight" : "text-muted")}
          >
            <Icon className="size-[22px]" aria-hidden="true" />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
