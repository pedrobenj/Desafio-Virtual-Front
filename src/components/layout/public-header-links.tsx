"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import { isLinkActive, PUBLIC_LINKS } from "./public-links";

export function PublicHeaderLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Principal" className="flex gap-2">
      {PUBLIC_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={isLinkActive(link, pathname) ? "page" : undefined}
          className={cn("rounded-xl px-4 py-2.5 font-semibold", isLinkActive(link, pathname) ? "text-highlight" : "text-muted hover:text-white")}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
