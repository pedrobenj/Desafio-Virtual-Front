"use client";

import { Search } from "lucide-react";
import { Field } from "./field";
import { Input } from "./input";

interface SearchFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

export function SearchField({ label, placeholder, value, onChange }: SearchFieldProps) {
  return (
    <Field label={label}>
      {(control) => (
        <span className="relative block">
          <Search className="absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-[#6f6c86]" aria-hidden="true" />
          <Input
            {...control}
            type="search"
            autoComplete="off"
            placeholder={placeholder}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="pl-11"
          />
        </span>
      )}
    </Field>
  );
}
