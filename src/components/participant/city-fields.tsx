"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import { useMunicipios } from "@/hooks/data/use-municipios";
import { UF_OPTIONS } from "@/lib/utils/uf";

export interface CityFormValues {
  uf: string;
  codigoIbge: string;
}

/** Estado e cidade em lista: nada de cidade em texto livre. */
export function CityFields() {
  const { control, register, setValue, formState } = useFormContext<CityFormValues>();
  const [uf, codigoIbge] = useWatch({ control, name: ["uf", "codigoIbge"] });
  const municipios = useMunicipios(uf);
  const options = (municipios.data ?? []).map((item) => ({ value: item.codigoIbge, label: item.nome }));
  return (
    <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3">
      <Field label="Estado" error={formState.errors.uf?.message}>
        {(field) => (
          <Select
            {...field}
            options={UF_OPTIONS}
            placeholder="UF"
            {...register("uf", { onChange: () => setValue("codigoIbge", "") })}
          />
        )}
      </Field>
      <Field label="Cidade" error={formState.errors.codigoIbge?.message ?? municipios.error?.message}>
        {(field) => (
          <Select
            {...field}
            options={options}
            placeholder={municipios.isFetching ? "Carregando..." : "Escolha"}
            disabled={!uf}
            value={codigoIbge}
            onChange={(event) => setValue("codigoIbge", event.target.value, { shouldValidate: true })}
          />
        )}
      </Field>
    </div>
  );
}
