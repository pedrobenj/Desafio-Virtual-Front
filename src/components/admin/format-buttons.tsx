"use client";

import { Button } from "@/components/ui/button";
import { EXPORTACAO_FORMATO, EXPORTACAO_FORMATO_LABEL, type ExportacaoFormato } from "@/enums/exportacao.enum";

interface FormatButtonsProps {
  formatos?: readonly ExportacaoFormato[];
  isLoading: boolean;
  disabled?: boolean;
  onSelect: (formato: ExportacaoFormato) => void;
}

export function FormatButtons({ formatos = EXPORTACAO_FORMATO, isLoading, disabled, onSelect }: FormatButtonsProps) {
  return (
    <div role="group" aria-label="Formato" className="grid grid-cols-3 gap-2.5">
      {formatos.map((formato) => (
        <Button key={formato} size="md" variant="highlight" isLoading={isLoading} disabled={disabled} onClick={() => onSelect(formato)}>
          {EXPORTACAO_FORMATO_LABEL[formato]}
        </Button>
      ))}
    </div>
  );
}
