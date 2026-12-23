"use client";

import { ChipGroup } from "@/components/ui/chip-group";

const OPTIONS = [
  { value: "todos", label: "Todos" },
  { value: "acabando", label: "Acabando" },
] as const;

interface LowStockChipsProps {
  onlyLow: boolean;
  onChange: (onlyLow: boolean) => void;
}

export function LowStockChips({ onlyLow, onChange }: LowStockChipsProps) {
  return <ChipGroup label="Estoque" options={OPTIONS} isSelected={(value) => (value === "acabando") === onlyLow} onSelect={(value) => onChange(value === "acabando")} />;
}
