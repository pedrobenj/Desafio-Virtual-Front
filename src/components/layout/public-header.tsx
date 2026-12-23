import { LockKeyhole } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { PublicHeaderLinks } from "./public-header-links";
import { SiteLogo } from "./site-logo";
import { ThemeToggle } from "./theme-toggle";

/** Só no computador: no celular a navegação fica embaixo, perto do polegar. */
export function PublicHeader() {
  return (
    <header className="border-track hidden border-b md:block">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" aria-label="Página inicial">
          <Suspense fallback={<Skeleton className="h-10 w-52" />}>
            <SiteLogo variant="inline" />
          </Suspense>
        </Link>
        <div className="flex items-center gap-3">
          <Suspense>
            <PublicHeaderLinks />
          </Suspense>
          <ThemeToggle />
          <Button asChild variant="outline" size="sm">
            <Link href="/admin" prefetch={false} rel="nofollow">
              <LockKeyhole aria-hidden="true" /> Organizador
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
