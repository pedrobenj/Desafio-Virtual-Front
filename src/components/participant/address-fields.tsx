"use client";

import { useFormContext } from "react-hook-form";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCepLookup } from "@/hooks/data/use-cep-lookup";
import { maskCep } from "@/lib/utils/mask";
import type { EnderecoFormValues } from "@/lib/validations/forms/endereco.schema";
import { useMockMode } from "@/hooks/use-mock-mode";
import { CityFields } from "./city-fields";

/** O CEP preenche o endereço; tudo continua editável, com a cidade sempre em lista. */
export function AddressFields() {
  const isMock = useMockMode();
  const { register, formState, setValue } = useFormContext<EnderecoFormValues>();
  const { errors } = formState;
  const lookup = useCepLookup((endereco) => {
    const options = { shouldValidate: true };
    if (endereco.logradouro) setValue("logradouro", endereco.logradouro, options);
    if (endereco.bairro) setValue("bairro", endereco.bairro, options);
    setValue("uf", endereco.uf, options);
    setValue("codigoIbge", endereco.codigoIbge, options);
  });
  const hint = lookup.isPending
    ? "Buscando o endereço..."
    : lookup.isNotFound
      ? "Não achamos este CEP. Preencha o endereço abaixo."
      : isMock
        ? "Preenche rua, cidade e estado. Exemplo: 61700-000."
        : "Preenche rua, cidade e estado para você.";
  return (
    <>
      <Field label="CEP" error={errors.cep?.message} hint={hint}>
        {(control) => (
          <Input
            {...control}
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="00000-000"
            {...register("cep", {
              onChange: (event: { target: { value: string } }) => {
                event.target.value = maskCep(event.target.value);
                lookup.search(event.target.value);
              },
            })}
          />
        )}
      </Field>
      <Field label="Rua" error={errors.logradouro?.message}>
        {(control) => <Input {...control} autoComplete="address-line1" {...register("logradouro")} />}
      </Field>
      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3">
        <Field label="Número" error={errors.numero?.message}>
          {(control) => <Input {...control} {...register("numero")} />}
        </Field>
        <Field label="Complemento" error={errors.complemento?.message}>
          {(control) => <Input {...control} placeholder="Opcional" {...register("complemento")} />}
        </Field>
      </div>
      <Field label="Bairro" error={errors.bairro?.message}>
        {(control) => <Input {...control} {...register("bairro")} />}
      </Field>
      <CityFields />
    </>
  );
}
