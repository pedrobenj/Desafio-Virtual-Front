import { Flag, Medal } from "lucide-react";
import { RunnerIcon } from "@/components/brand/runner-icon";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { SectionTitle } from "@/components/ui/section-title";
import { StepCard } from "./step-card";

const STEPS = [
  { icon: Flag, title: "Escolha", text: "Escolha o desafio, a distância e pague.", tone: "bg-sky" },
  { icon: RunnerIcon, title: "Corra", text: "Corra, caminhe ou pedale e lance seus km.", tone: "bg-cta" },
  { icon: Medal, title: "Conquiste", text: "Complete a meta e receba a medalha em casa.", tone: "bg-highlight" },
];

export function HowItWorks() {
  return (
    <section className="flex flex-col gap-4">
      <RevealOnScroll>
        <SectionTitle className="text-[28px]">Como funciona</SectionTitle>
      </RevealOnScroll>
      <ol role="list" className="grid gap-3 sm:grid-cols-3">
        {STEPS.map((step, index) => (
          <StepCard key={step.title} order={index} {...step} />
        ))}
      </ol>
    </section>
  );
}
