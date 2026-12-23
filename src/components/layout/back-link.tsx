import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";

interface BackLinkProps {
  href: string;
  children: string;
}

export function BackLink({ href, children }: BackLinkProps) {
  return (
    <Link href={href as Route} className="text-muted -ml-1 inline-flex min-h-11 items-center gap-1.5 self-start pr-3 font-semibold">
      <ChevronLeft className="size-5" aria-hidden="true" />
      {children}
    </Link>
  );
}
