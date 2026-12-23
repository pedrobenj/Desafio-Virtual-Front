"use client";

import { useFormContext } from "react-hook-form";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { DesafioFormValues } from "@/lib/validations/forms/desafio.schema";

export function DesafioStepDates() {
  const { register, formState } = useFormContext<DesafioFormValues>();
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Início" error={formState.errors.inicio?.message}>
          {(control) => <Input {...control} type="date" {...register("inicio")} />}
        </Field>
        <Field label="Término" error={formState.errors.fim?.message}>
          {(control) => <Input {...control} type="date" {...register("fim")} />}
        </Field>
      </div>
      <p className="text-muted">Em breve, em andamento e finalizado mudam sozinhos por estas datas.</p>
      <Field label="Vagas totais" hint="Vazio = ilimitado." error={formState.errors.vagasTotais?.message}>
        {(control) => <Input {...control} inputMode="numeric" {...register("vagasTotais")} />}
      </Field>
    </>
  );
}
