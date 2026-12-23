import Link from "next/link";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { FooterGate } from "./footer-gate";
import { OrganizerCard } from "./organizer-card";
import { SiteLogo } from "./site-logo";

const LINKS = [
  { href: "/", label: "Desafios" },
  { href: "/combos", label: "Combos" },
  { href: "/loja", label: "Loja" },
  { href: "/consulta", label: "Consultar meu desafio" },
] as const;

export function PublicFooter() {
  return (
    <FooterGate>
      <footer className="border-track border-t">
        <div aria-hidden="true" className="flex h-1.5">
          <span className="bg-cta flex-3" />
          <span className="bg-highlight flex-2" />
          <span className="bg-sky flex-1" />
        </div>
        <div className="mx-auto grid max-w-6xl gap-7 px-4 pt-8 pb-32 sm:px-6 md:grid-cols-[minmax(0,1fr)_380px] md:items-center md:py-10">
          <div className="flex flex-col gap-4">
            <Suspense fallback={<Skeleton className="h-20 w-46" />}>
              <SiteLogo className="h-20 self-start" />
            </Suspense>
            <p className="text-muted text-[17px]">Cada km conta. Corra, caminhe ou pedale no seu ritmo.</p>
            <nav aria-label="Rodapé" className="-mx-2 flex flex-wrap gap-x-2">
              {LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center px-2 font-semibold hover:underline">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <OrganizerCard />
        </div>
      </footer>
    </FooterGate>
  );
}
