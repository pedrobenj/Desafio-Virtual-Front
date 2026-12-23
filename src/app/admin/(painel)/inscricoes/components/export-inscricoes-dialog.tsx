"use client";

import { useState } from "react";
import { FormatButtons } from "@/components/admin/format-buttons";
import { ChipGroup } from "@/components/ui/chip-group";
import { FormError } from "@/components/ui/form-error";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { INSCRICAO_COLUNA, INSCRICAO_COLUNA_LABEL, type InscricaoColuna } from "@/enums/exportacao.enum";
import { useExport } from "@/hooks/data/use-export";
import { pluralize } from "@/lib/utils/format";
import type { FiltroInscricoes } from "@/types/admin-inscricao.interface";

interface ExportInscricoesDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  total: number;
  filtro: FiltroInscricoes;
}

export function ExportInscricoesDialog({ open, onOpenChange, total, filtro }: ExportInscricoesDialogProps) {
  const [colunas, setColunas] = useState<InscricaoColuna[]>([...INSCRICAO_COLUNA]);
  const exportFile = useExport(() => onOpenChange(false));
  const { desafioId, ...rest } = filtro;
  const filtros = Object.fromEntries(Object.entries(rest).filter(([, value]) => value !== undefined));
  return (
    <ResponsiveDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Exportar inscrições"
      description={`Escolha as colunas e o formato. Sai com ${pluralize(total, "inscrição", "inscrições")}, já com os filtros.`}
    >
      <ChipGroup
        wrap
        label="Colunas"
        options={INSCRICAO_COLUNA.map((value) => ({ value, label: INSCRICAO_COLUNA_LABEL[value] }))}
        isSelected={(value) => colunas.includes(value)}
        onSelect={(value) =>
          setColunas((current) =>
            // Mantém a ordem original das colunas na planilha.
            INSCRICAO_COLUNA.filter((item) => (item === value ? !current.includes(item) : current.includes(item))),
          )
        }
      />
      {colunas.length === 0 && <FormError>Escolha ao menos uma coluna.</FormError>}
      <FormatButtons
        isLoading={exportFile.isPending}
        disabled={!colunas.length || total === 0}
        onSelect={(formato) => exportFile.mutate({ tipo: "inscricoes", formato, colunas, desafioId, filtros })}
      />
    </ResponsiveDialog>
  );
}
