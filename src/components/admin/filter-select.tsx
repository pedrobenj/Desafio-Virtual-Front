"use client";

import { Field } from "@/components/ui/field";
import { Select, type SelectOption } from "@/components/ui/select";

interface FilterSelectProps<T extends string> {
  label: string;
  value: T | undefined;
  options: (SelectOption & { value: T })[];
  placeholder?: string;
  onChange: (value: T | undefined) => void;
}

export function FilterSelect<T extends string>({ label, value, options, placeholder = "Todas", onChange }: FilterSelectProps<T>) {
  return (
    <Field label={label}>
      {(control) => (
        <Select {...control} placeholder={placeholder} value={value ?? ""} options={options} onChange={(event) => onChange((event.target.value || undefined) as T | undefined)} />
      )}
    </Field>
  );
}
