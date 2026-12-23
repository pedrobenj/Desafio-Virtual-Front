"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { FormError } from "@/components/ui/form-error";
import { SectionTitle } from "@/components/ui/section-title";
import { Select } from "@/components/ui/select";
import { SwitchRow } from "@/components/ui/switch-row";
import { FORMA_ENTREGA, FORMA_ENTREGA_LABEL } from "@/enums/forma-entrega.enum";
import { FRETE_TIPO, FRETE_TIPO_LABEL } from "@/enums/frete-tipo.enum";
import { toggleItem } from "@/lib/utils/toggle-item";
import type { ConfigurarFormValues } from "@/lib/validations/forms/configurar-desafio.schema";
import { MoneyInput } from "@/components/admin/money-input";

export function PriceSection() {
  const { control, register, formState } = useFormContext<ConfigurarFormValues>();
  return (
    <Card className="flex flex-col gap-3">
      <SectionTitle>Valor e entrega</SectionTitle>
      <Field label="Valor da inscrição (R$)" hint="Vale para as próximas inscrições." error={formState.errors.preco?.message}>
        {(field) => <MoneyInput {...field} registration={register("preco")} />}
      </Field>
      <Field label="Frete">
        {(field) => (
          <Select {...field} options={FRETE_TIPO.map((value) => ({ value, label: FRETE_TIPO_LABEL[value] }))} {...register("freteTipo")} />
        )}
      </Field>
      <Controller
        control={control}
        name="formasEntrega"
        render={({ field }) => (
          <div>
            {FORMA_ENTREGA.map((forma) => (
              <SwitchRow
                key={forma}
                label={FORMA_ENTREGA_LABEL[forma]}
                checked={field.value.includes(forma)}
                onCheckedChange={() => field.onChange(toggleItem(field.value, forma))}
              />
            ))}
          </div>
        )}
      />
      <FormError>{formState.errors.formasEntrega?.message}</FormError>
    </Card>
  );
}
