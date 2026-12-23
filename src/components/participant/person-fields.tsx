"use client";

import { useFormContext } from "react-hook-form";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { maskPhone } from "@/lib/utils/mask";

export interface PersonFormValues {
  nome: string;
  whatsapp: string;
}

/** Usado dentro de um `FormProvider` que tenha nome e whatsapp. */
export function PersonFields() {
  const { register, formState } = useFormContext<PersonFormValues>();
  return (
    <>
      <Field label="Nome completo" error={formState.errors.nome?.message}>
        {(control) => <Input {...control} autoComplete="name" autoCapitalize="words" {...register("nome")} />}
      </Field>
      <Field label="WhatsApp" error={formState.errors.whatsapp?.message}>
        {(control) => (
          <Input
            {...control}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="(00) 00000-0000"
            {...register("whatsapp", {
              onChange: (event: { target: { value: string } }) => {
                event.target.value = maskPhone(event.target.value);
              },
            })}
          />
        )}
      </Field>
    </>
  );
}
