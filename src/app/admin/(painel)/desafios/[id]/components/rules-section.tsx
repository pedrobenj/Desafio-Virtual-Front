"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SectionTitle } from "@/components/ui/section-title";
import { SwitchRow } from "@/components/ui/switch-row";
import type { ConfigurarFormValues } from "@/lib/validations/forms/configurar-desafio.schema";

const SWITCHES = [
  { name: "fotoObrigatoria", label: "Exigir foto do treino" },
  { name: "correcaoPeloParticipante", label: "Participante pode corrigir os km" },
  { name: "rankingPublico", label: "Ranking aberto a todos" },
] as const;

export function RulesSection() {
  const { control, register, formState } = useFormContext<ConfigurarFormValues>();
  return (
    <Card className="flex flex-col gap-3">
      <SectionTitle>Regras de km</SectionTitle>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Km por lançamento" error={formState.errors.maximo?.message}>
          {(field) => <Input {...field} inputMode="decimal" placeholder="Sem limite" {...register("maximo")} />}
        </Field>
        <Field label="Dias de atraso" error={formState.errors.diasRetroativos?.message}>
          {(field) => <Input {...field} inputMode="numeric" placeholder="Sem limite" {...register("diasRetroativos")} />}
        </Field>
      </div>
      <div>
        {SWITCHES.map((item) => (
          <Controller
            key={item.name}
            control={control}
            name={item.name}
            render={({ field }) => <SwitchRow label={item.label} checked={field.value} onCheckedChange={field.onChange} />}
          />
        ))}
      </div>
    </Card>
  );
}
