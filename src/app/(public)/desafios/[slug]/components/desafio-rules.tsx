import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/ui/section-title";
import { formatKm, pluralize } from "@/lib/utils/format";
import type { DesafioDetalhe } from "@/types/desafio.interface";

interface DesafioRulesProps {
  desafio: DesafioDetalhe;
}

export function DesafioRules({ desafio }: DesafioRulesProps) {
  const { regras } = desafio;
  const rules = [
    "Valem os km feitos dentro do período do desafio.",
    regras.fotoObrigatoria && "Cada lançamento precisa de uma foto do treino.",
    regras.maximoPorRegistroMetros !== null && `Cada lançamento pode ter até ${formatKm(regras.maximoPorRegistroMetros)}.`,
    regras.diasRetroativos !== null && `Você tem ${pluralize(regras.diasRetroativos, "dia", "dias")} para lançar um treino atrasado.`,
    "Quem completa a meta recebe a medalha.",
  ].filter((rule) => rule !== false);
  return (
    <Card className="flex flex-col gap-2">
      <SectionTitle>Regras do desafio</SectionTitle>
      <ul className="flex list-disc flex-col gap-1.5 pl-5">
        {rules.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
    </Card>
  );
}
