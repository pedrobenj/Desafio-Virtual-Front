import { Suspense } from "react";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { SectionTitle } from "@/components/ui/section-title";
import { CombosSection } from "./components/combos-section";
import { ConsultaCard } from "./components/consulta-card";
import { DesafiosAbertos } from "./components/desafios-abertos";
import { Hero } from "./components/hero";
import { HowItWorks } from "./components/how-it-works";
import { Sponsors } from "./components/sponsors";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Hero />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-5 sm:px-6 md:py-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="lg:sticky lg:top-6 lg:order-2">
          <ConsultaCard />
        </div>
        <div className="flex flex-col gap-9">
          <section id="desafios" className="flex scroll-mt-4 flex-col gap-4">
            <SectionTitle className="text-[28px]">Desafios abertos</SectionTitle>
            <Suspense fallback={<SkeletonList count={3} itemClassName="h-72" className="sm:grid sm:grid-cols-2" />}>
              <DesafiosAbertos />
            </Suspense>
          </section>
          <Suspense>
            <CombosSection />
          </Suspense>
          <HowItWorks />
        </div>
      </div>
      <Suspense>
        <Sponsors />
      </Suspense>
    </>
  );
}
