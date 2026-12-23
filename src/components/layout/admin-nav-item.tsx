"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType } from "react";
import { cn } from "@/lib/utils/cn";
import { isAreaActive } from "./admin-areas";

interface AdminNavItemProps {
  label: string;
  icon: ComponentType<{ className?: string }>;
  href?: Route;
  onClick?: () => void;
  isActive?: boolean;
  /** Ação principal: botão redondo acima da barra. */
  isRaised?: boolean;
}

export function AdminNavItem({ label, icon: Icon, href, onClick, isActive, isRaised }: AdminNavItemProps) {
  const pathname = usePathname();
  const active = href ? isAreaActive(href, pathname) : isActive;
  const classes = cn(
    "flex min-h-14 min-w-0 flex-col items-center justify-end gap-1 pb-1 text-[13px] font-semibold",
    active ? "text-accent-warm" : "text-muted",
  );
  const content = (
    <>
      {isRaised ? (
        <span className="bg-cta text-brand-dark border-background -mt-7 grid size-[58px] place-items-center rounded-full border-4">
          <Icon className="size-7" />
        </span>
      ) : (
        <Icon className="size-[22px]" />
      )}
      {label}
    </>
  );
  if (!href) {
    return (
      <button type="button" aria-haspopup="dialog" onClick={onClick} className={classes}>
        {content}
      </button>
    );
  }
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={classes}>
      {content}
    </Link>
  );
}
