"use client";

import { useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { maskDecimal } from "@/lib/utils/mask";
import { QUICK_KM } from "@/lib/validations/forms/registro-km.schema";

/** Campo grande de km com atalhos. Vive em um `FormProvider` com o campo `km`. */
export function KmInput() {
  const { register, setValue, formState } = useFormContext<{ km: string }>();
  return (
    <>
      <Field label="Quilômetros" error={formState.errors.km?.message}>
        {(control) => (
          <Input
            {...control}
            inputMode="decimal"
            autoComplete="off"
            placeholder="0,0"
            className="display h-20 text-center text-[50px]"
            {...register("km", {
              onChange: (event: { target: { value: string } }) => {
                event.target.value = maskDecimal(event.target.value);
              },
            })}
          />
        )}
      </Field>
      <div role="group" aria-label="Distâncias rápidas" className="grid grid-cols-4 gap-2">
        {QUICK_KM.map((km) => (
          <Button key={km} variant="outline" size="md" className="px-0" aria-label={`${km} km`} onClick={() => setValue("km", km, { shouldValidate: true })}>
            {km}
          </Button>
        ))}
      </div>
    </>
  );
}
