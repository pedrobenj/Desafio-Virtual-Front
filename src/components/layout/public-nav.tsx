"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SPRING } from "@/animations/reveal.animation";
import { cn } from "@/lib/utils/cn";
import { ThemeToggle } from "./theme-toggle";
import { isLinkActive, PUBLIC_LINKS } from "./public-links";

export function PublicNav() {
  const pathname = usePathname();
  // Na inscrição a tela é só do formulário.
  if (pathname.endsWith("/inscricao")) return null;
  const activeIndex = PUBLIC_LINKS.findIndex((link) => isLinkActive(link, pathname));
  return (
    <nav
      aria-label="Principal"
      className="bg-background border-track fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t px-3 pt-2 pb-[max(.75rem,env(safe-area-inset-bottom))] md:hidden"
    >
      {activeIndex >= 0 && (
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ x: `${activeIndex * 100}%` }}
          transition={SPRING}
          className="absolute top-0 left-3 flex w-[calc((100%-1.5rem)/4)] justify-center"
        >
          <span className="bg-accent h-1 w-10 rounded-b-full" />
        </motion.span>
      )}
      {PUBLIC_LINKS.map((link) => {
        const isActive = isLinkActive(link, pathname);
        const Icon = link.icon;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={cn("flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-sm font-semibold", isActive ? "text-accent" : "text-muted")}
          >
            <Icon className={cn("size-[22px] transition-transform duration-300", isActive && "-translate-y-0.5 scale-110")} aria-hidden="true" />
            {link.label}
          </Link>
        );
      })}
      <ThemeToggle variant="nav" />
    </nav>
  );
}
