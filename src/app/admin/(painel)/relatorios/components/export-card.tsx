"use client";

import { FormatButtons } from "@/components/admin/format-buttons";
import { SectionTitle } from "@/components/ui/section-title";
import type { ExportacaoTipo } from "@/enums/exportacao.enum";
import { useExport } from "@/hooks/data/use-export";

interface ExportCardProps {
  desafioId: string;
  tipo: ExportacaoTipo;
  title: string;
  text: string;
}

export function ExportCard({ desafioId, tipo, title, text }: ExportCardProps) {
  const exportFile = useExport();
  return (
    <li className="bg-surface rounded-card flex flex-col gap-3 p-4 shadow-[0_1px_0_var(--edge)]">
      <SectionTitle>{title}</SectionTitle>
      <p className="text-muted flex-1">{text}</p>
      <FormatButtons isLoading={exportFile.isPending} onSelect={(formato) => exportFile.mutate({ tipo, formato, desafioId })} />
    </li>
  );
}
