"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Card } from "@/components/ui/card";
import { ChipGroup } from "@/components/ui/chip-group";
import { FormError } from "@/components/ui/form-error";
import { SectionTitle } from "@/components/ui/section-title";
import { formatKm } from "@/lib/utils/format";
import { toggleItem } from "@/lib/utils/toggle-item";
import { METAS_PADRAO, type ConfigurarFormValues } from "@/lib/validations/forms/configurar-desafio.schema";

export function GoalsSection() {
  const { control, formState } = useFormContext<ConfigurarFormValues>();
  return (
    <Card className="flex flex-col gap-3">
      <SectionTitle>Metas oferecidas</SectionTitle>
      <Controller
        control={control}
        name="metasMetros"
        render={({ field }) => (
          <ChipGroup
            wrap
            label="Metas oferecidas"
            options={[...new Set([...METAS_PADRAO, ...field.value])].sort((a, b) => a - b).map((value) => ({ value, label: formatKm(value) }))}
            isSelected={(value) => field.value.includes(value)}
            onSelect={(value) => field.onChange(toggleItem(field.value, value))}
          />
        )}
      />
      <FormError>{formState.errors.metasMetros?.message}</FormError>
    </Card>
  );
}
