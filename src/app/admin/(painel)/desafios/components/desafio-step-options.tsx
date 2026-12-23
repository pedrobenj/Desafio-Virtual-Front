"use client";

import { Controller, useFormContext } from "react-hook-form";
import { ChipGroup } from "@/components/ui/chip-group";
import { FormError } from "@/components/ui/form-error";
import { SwitchRow } from "@/components/ui/switch-row";
import { MODALIDADE, MODALIDADE_LABEL } from "@/enums/modalidade.enum";
import { toggleItem } from "@/lib/utils/toggle-item";
import type { DesafioFormValues } from "@/lib/validations/forms/desafio.schema";

export function DesafioStepOptions() {
  const { control, formState } = useFormContext<DesafioFormValues>();
  return (
    <>
      <span className="font-semibold">Modalidades</span>
      <Controller
        control={control}
        name="modalidades"
        render={({ field }) => (
          <ChipGroup
            wrap
            label="Modalidades"
            options={MODALIDADE.map((value) => ({ value, label: MODALIDADE_LABEL[value] }))}
            isSelected={(value) => field.value.includes(value)}
            onSelect={(value) => field.onChange(toggleItem(field.value, value))}
          />
        )}
      />
      <FormError>{formState.errors.modalidades?.message}</FormError>
      <Controller
        control={control}
        name="inscricoesAbertas"
        render={({ field }) => <SwitchRow label="Inscrições abertas" checked={field.value} onCheckedChange={field.onChange} />}
      />
      <Controller
        control={control}
        name="publicado"
        render={({ field }) => <SwitchRow label="Mostrar no site" checked={field.value} onCheckedChange={field.onChange} />}
      />
    </>
  );
}
