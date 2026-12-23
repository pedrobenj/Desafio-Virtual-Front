"use client";

import { UNPAID_OPTIONS } from "@/lib/utils/unpaid";
import { FilterSelect } from "./filter-select";

interface UnpaidFilterProps {
  value: number | undefined;
  onChange: (dias: number | undefined) => void;
}

export function UnpaidFilter({ value, onChange }: UnpaidFilterProps) {
  return (
    <FilterSelect
      label="Sem pagar há"
      placeholder="Qualquer prazo"
      value={value === undefined ? undefined : String(value)}
      options={UNPAID_OPTIONS}
      onChange={(dias) => onChange(dias === undefined ? undefined : Number(dias))}
    />
  );
}
