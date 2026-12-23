import { ChevronRight } from "lucide-react";
import { Suspense } from "react";
import { SiteLogo } from "@/components/layout/site-logo";
import { RaceStrip } from "@/components/motion/race-strip";
import { Reveal } from "@/components/motion/reveal";
import { ScrollMedal } from "@/components/motion/scroll-medal";
import { WordReveal } from "@/components/motion/word-reveal";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="bg-brand relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-5 pt-4 pb-7 sm:px-6 md:py-16">
        <div className="animate-drop absolute top-0 -right-12 w-[min(60vw,230px)] md:right-10 md:w-[320px]">
          <ScrollMedal ilustracao="noite" />
        </div>
        <div className="relative flex flex-col items-start gap-6 md:max-w-md">
          <div className="min-h-16 md:hidden">
            <Suspense>
              <SiteLogo />
            </Suspense>
          </div>
          <h1 className="display max-w-[215px] text-[46px] leading-[.95] text-balance md:max-w-md md:text-7xl">
            <WordReveal text="Cada km vira conquista" />
          </h1>
          <Reveal order={4}>
            <p className="max-w-[190px] text-[17px] md:max-w-sm md:text-xl">
              Escolha sua meta, acompanhe seu progresso e receba sua medalha.
            </p>
          </Reveal>
          <Reveal order={5} className="w-full md:w-auto">
            <Button asChild block className="group md:px-8">
              <a href="#desafios">
                Quero me inscrever <ChevronRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </Button>
          </Reveal>
        </div>
        <div className="relative mt-6 md:mt-12">
          <RaceStrip />
        </div>
      </div>
    </section>
  );
}
