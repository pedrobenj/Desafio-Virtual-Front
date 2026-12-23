"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils/cn";

interface ThemeToggleProps {
  /** `icon`: só o ícone. `full`: ícone e texto na mesma linha. `nav`: item da barra de baixo. */
  variant?: "icon" | "full" | "nav";
  className?: string;
}

const STYLES = {
  icon: "bg-surface-muted size-11 justify-center rounded-[14px]",
  full: "min-h-11 gap-2.5 rounded-xl px-1 font-semibold hover:underline",
  nav: "text-muted min-h-14 flex-col justify-center gap-1 rounded-xl text-sm font-semibold",
} as const;

export function ThemeToggle({ variant = "icon", className }: ThemeToggleProps) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  const Icon = isDark ? Sun : Moon;
  const name = isDark ? "Modo claro" : "Modo escuro";
  return (
    <button type="button" aria-label={name} onClick={toggle} className={cn("flex flex-none items-center", STYLES[variant], className)}>
      <Icon className="size-[22px]" aria-hidden="true" />
      {variant !== "icon" && <span>{name}</span>}
    </button>
  );
}
