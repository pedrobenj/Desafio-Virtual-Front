"use client";

import { ChipGroup } from "@/components/ui/chip-group";
import { MODALIDADE_LABEL, type Modalidade } from "@/enums/modalidade.enum";
import { formatKm } from "@/lib/utils/format";

interface CategoryPickerProps {
  metasMetros: number[];
  modalidades: Modalidade[];
  metaMetros: number;
  modalidade: Modalidade;
  onChange: (category: { metaMetros: number; modalidade: Modalidade }) => void;
}

/** Ranking e premiação são sempre por meta e modalidade. */
export function CategoryPicker({ metasMetros, modalidades, metaMetros, modalidade, onChange }: CategoryPickerProps) {
  return (
    <div className="flex flex-col gap-2">
      <ChipGroup
        label="Meta"
        options={metasMetros.map((value) => ({ value, label: formatKm(value) }))}
        isSelected={(value) => value === metaMetros}
        onSelect={(value) => onChange({ metaMetros: value, modalidade })}
      />
      {modalidades.length > 1 && (
        <ChipGroup
          label="Modalidade"
          options={modalidades.map((value) => ({ value, label: MODALIDADE_LABEL[value] }))}
          isSelected={(value) => value === modalidade}
          onSelect={(value) => onChange({ metaMetros, modalidade: value })}
        />
      )}
    </div>
  );
}
