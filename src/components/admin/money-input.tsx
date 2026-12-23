"use client";

import type { ComponentProps } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { maskDecimal } from "@/lib/utils/mask";

interface MoneyInputProps extends Omit<ComponentProps<"input">, "name" | "ref" | "onChange" | "onBlur"> {
  registration: UseFormRegisterReturn;
}

export function MoneyInput({ registration, ...props }: MoneyInputProps) {
  return (
    <Input
      inputMode="decimal"
      autoComplete="off"
      placeholder="0,00"
      {...props}
      {...registration}
      onChange={(event) => {
        event.target.value = maskDecimal(event.target.value);
        void registration.onChange(event);
      }}
    />
  );
}
