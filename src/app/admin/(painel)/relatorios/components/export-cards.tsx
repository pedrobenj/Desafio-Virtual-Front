import { ExportCard } from "./export-card";

const REPORTS = [
  { tipo: "participantes", title: "Participantes e progresso", text: "Cadastro, meta, km feitos, km restantes, percentual e situação." },
  { tipo: "registros", title: "Registros de quilometragem", text: "Todos os lançamentos, com data, km, observação e autor." },
  { tipo: "entregas", title: "Entregas de medalhas", text: "Pessoas por cidade, com situação e etapa da entrega." },
] as const;

interface ExportCardsProps {
  desafioId: string;
}

export function ExportCards({ desafioId }: ExportCardsProps) {
  return (
    <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {REPORTS.map((report) => (
        <ExportCard key={report.tipo} desafioId={desafioId} {...report} />
      ))}
    </ul>
  );
}
