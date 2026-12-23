"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { areaTitle } from "./admin-areas";

interface AdminHeaderProps {
  logo: ReactNode;
}

export function AdminHeader({ logo }: AdminHeaderProps) {
  const pathname = usePathname();
  return (
    <header className="border-track flex min-h-[68px] items-center justify-between gap-3 border-b px-4 pt-[max(.75rem,env(safe-area-inset-top))] pb-3 md:px-8 lg:border-0 lg:pt-8 lg:pb-0">
      <h1 className="display text-[30px] lg:text-[42px]">{areaTitle(pathname)}</h1>
      <span className="flex-none lg:hidden">{logo}</span>
    </header>
  );
}
