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
    <header className="bg-brand-dark flex min-h-[68px] items-center justify-between gap-3 px-4 pt-[max(.75rem,env(safe-area-inset-top))] pb-3 text-white md:px-8 lg:bg-transparent lg:pt-8 lg:pb-0 lg:text-brand-dark">
      <h1 className="display text-[30px] lg:text-[42px]">{areaTitle(pathname)}</h1>
      <span className="flex-none lg:hidden">{logo}</span>
    </header>
  );
}
