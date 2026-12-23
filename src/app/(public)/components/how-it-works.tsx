import { SectionTitle } from "@/components/ui/section-title";

export function HowItWorks() {
  return (
    <section className="flex flex-col gap-3">
      <SectionTitle className="text-[28px]">Como funciona</SectionTitle>
      <ol className="flex list-decimal flex-col gap-2 pl-6 text-[17px] marker:font-bold">
        <li>Escolha o desafio, a distância e pague.</li>
        <li>Corra, caminhe ou pedale e lance seus km.</li>
        <li>Complete a meta e receba a medalha em casa.</li>
      </ol>
    </section>
  );
}
