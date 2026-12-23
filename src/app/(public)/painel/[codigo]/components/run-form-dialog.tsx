"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { KmInput } from "@/components/km/km-input";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { formatKmValue } from "@/lib/utils/format";
import { emptyToNull, parseKmToMeters } from "@/lib/utils/parse";
import { createRunFormSchema, type RunFormValues } from "@/lib/validations/forms/registro-km.schema";
import type { PainelDetalhe, RegistrarKmRequest, RegistroKm } from "@/types/painel.interface";
import { PhotoField } from "./photo-field";

interface RunFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  registro: RegistroKm | null;
  regras: PainelDetalhe["lancamento"];
  isSaving: boolean;
  error?: string;
  onSubmit: (values: { registro: Omit<RegistrarKmRequest, "fotoId">; foto: File | null }) => void;
}

export function RunFormDialog({ open, onOpenChange, registro, regras, isSaving, error, onSubmit }: RunFormDialogProps) {
  const schema = useMemo(() => createRunFormSchema(regras), [regras]);
  const [foto, setFoto] = useState<File | null>(null);
  const [fotoError, setFotoError] = useState<string>();
  const form = useForm<RunFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      km: registro ? formatKmValue(registro.distanciaMetros).replace(/\./g, "") : "",
      data: registro?.data ?? regras.dataMaxima,
      observacao: registro?.observacao ?? "",
    },
  });
  const submit = form.handleSubmit((values) => {
    if (regras.fotoObrigatoria && !foto && !registro?.temFoto) {
      setFotoError("Este desafio pede uma foto do treino.");
      return;
    }
    onSubmit({
      registro: {
        data: values.data,
        distanciaMetros: parseKmToMeters(values.km)!,
        observacao: emptyToNull(values.observacao),
      },
      foto,
    });
  });
  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange} title={registro ? "Editar treino" : "Registrar quilômetros"}>
      <FormProvider {...form}>
        <form noValidate onSubmit={(event) => void submit(event)} className="flex flex-col gap-4">
          <KmInput />
          <Field label="Data" error={form.formState.errors.data?.message}>
            {(control) => <Input {...control} type="date" min={regras.dataMinima} max={regras.dataMaxima} {...form.register("data")} />}
          </Field>
          <PhotoField
            isRequired={regras.fotoObrigatoria}
            file={foto}
            error={fotoError}
            onChange={(file, message) => {
              setFoto(file);
              setFotoError(message);
            }}
          />
          <Field label="Observação (opcional)" error={form.formState.errors.observacao?.message}>
            {(control) => <Input {...control} placeholder="Ex.: treino na praia" maxLength={200} {...form.register("observacao")} />}
          </Field>
          <FormError>{error}</FormError>
          <Button type="submit" block isLoading={isSaving}>
            {isSaving ? "Salvando..." : "Salvar"}
          </Button>
        </form>
      </FormProvider>
    </ResponsiveDialog>
  );
}
