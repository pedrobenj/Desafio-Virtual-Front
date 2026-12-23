"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { updateParticipanteAction } from "@/app/actions/admin-cadastros.actions";
import { CityFields } from "@/components/participant/city-fields";
import { PersonFields } from "@/components/participant/person-fields";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useCepLookup } from "@/hooks/data/use-cep-lookup";
import { maskCep } from "@/lib/utils/mask";
import { queryKeys } from "@/lib/utils/query-keys";
import {
  participanteFormSchema,
  toParticipanteForm,
  toParticipanteRequest,
  type ParticipanteFormValues,
} from "@/lib/validations/forms/participante.schema";
import type { ParticipanteFicha } from "@/types/participante.interface";

interface ParticipanteFormProps {
  ficha: ParticipanteFicha;
  onSaved: () => void;
}

export function ParticipanteForm({ ficha, onSaved }: ParticipanteFormProps) {
  const form = useForm<ParticipanteFormValues>({ resolver: zodResolver(participanteFormSchema), defaultValues: toParticipanteForm(ficha) });
  const lookup = useCepLookup((endereco) => {
    form.setValue("uf", endereco.uf, { shouldValidate: true });
    form.setValue("codigoIbge", endereco.codigoIbge, { shouldValidate: true });
  });
  // Cadastro antigo tem CEP, mas não o código da cidade: busca assim que abre.
  const hasSearched = useRef(false);
  useEffect(() => {
    if (hasSearched.current || ficha.codigoIbge || !ficha.cep) return;
    hasSearched.current = true;
    lookup.search(ficha.cep);
  }, [ficha, lookup]);
  const save = useActionMutation((values: ParticipanteFormValues) => updateParticipanteAction(ficha.id, toParticipanteRequest(values)), {
    invalidate: queryKeys.admin.all,
    successMessage: "Cadastro atualizado.",
    silentError: true,
    onSuccess: onSaved,
  });
  const submit = form.handleSubmit((values) => save.mutate(values));
  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={(event) => void submit(event)} className="flex flex-col gap-4">
        <PersonFields />
        <Field
          label="CEP"
          error={form.formState.errors.cep?.message}
          hint={lookup.isPending ? "Buscando a cidade..." : lookup.isNotFound ? "Não achamos este CEP. Escolha a cidade abaixo." : undefined}
        >
          {(control) => (
            <Input
              {...control}
              inputMode="numeric"
              autoComplete="off"
              placeholder="00000-000"
              {...form.register("cep", {
                onChange: (event: { target: { value: string } }) => {
                  event.target.value = maskCep(event.target.value);
                  lookup.search(event.target.value);
                },
              })}
            />
          )}
        </Field>
        <CityFields />
        <FormError>{save.error?.message}</FormError>
        <Button type="submit" block isLoading={save.isPending}>
          {save.isPending ? "Salvando..." : "Salvar"}
        </Button>
      </form>
    </FormProvider>
  );
}
