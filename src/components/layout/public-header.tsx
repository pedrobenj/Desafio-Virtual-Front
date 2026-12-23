import Link from "next/link";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { PublicHeaderLinks } from "./public-header-links";
import { SiteLogo } from "./site-logo";

/** Só no computador: no celular a navegação fica embaixo, perto do polegar. */
export function PublicHeader() {
  return (
    <header className="bg-night-deep hidden md:block">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" aria-label="Página inicial">
          <Suspense fallback={<Skeleton className="h-9 w-40" />}>
            <SiteLogo />
          </Suspense>
        </Link>
        <Suspense>
          <PublicHeaderLinks />
        </Suspense>
      </div>
    </header>
  );
}
