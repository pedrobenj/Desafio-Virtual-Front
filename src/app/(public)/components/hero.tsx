import { ChevronRight } from "lucide-react";
import { Suspense } from "react";
import { Medal } from "@/components/brand/medal";
import { SiteLogo } from "@/components/layout/site-logo";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="bg-brand relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-5 pt-4 pb-7 sm:px-6 md:py-16">
        <div className="animate-sway absolute top-0 -right-12 w-[min(60vw,230px)] origin-top md:right-10 md:w-[320px]">
          <Medal ilustracao="noite" className="block w-full" />
        </div>
        <div className="relative flex flex-col items-start gap-6 md:max-w-md">
          <div className="min-h-[62px] md:hidden">
            <Suspense>
              <SiteLogo stacked className="text-[25px]" />
            </Suspense>
          </div>
          <Reveal>
            <h1 className="display max-w-[215px] text-[46px] leading-[.95] text-balance md:max-w-md md:text-7xl">
              Cada km vira conquista
            </h1>
          </Reveal>
          <Reveal order={1}>
            <p className="max-w-[190px] text-[17px] md:max-w-sm md:text-xl">
              Escolha sua meta, acompanhe seu progresso e receba sua medalha.
            </p>
          </Reveal>
          <Reveal order={2} className="w-full md:w-auto">
            <Button asChild block className="md:px-8">
              <a href="#desafios">
                Quero me inscrever <ChevronRight aria-hidden="true" />
              </a>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
