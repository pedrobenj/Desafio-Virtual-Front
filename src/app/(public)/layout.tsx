import { Suspense } from "react";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { PublicNav } from "@/components/layout/public-nav";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <div data-theme="night" className="min-h-dvh">
      <a href="#conteudo" className="bg-highlight text-brand-dark sr-only z-50 rounded-xl p-3 font-bold focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
        Pular para o conteúdo
      </a>
      <PublicHeader />
      <main id="conteudo" className="pb-8">
        {children}
      </main>
      <Suspense>
        <PublicFooter />
      </Suspense>
      <Suspense>
        <PublicNav />
      </Suspense>
    </div>
  );
}
