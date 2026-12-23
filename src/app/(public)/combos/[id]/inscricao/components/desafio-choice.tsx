"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { ProductArt } from "@/components/brand/product-art";
import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import { FORMA_ENTREGA_LABEL, type FormaEntrega } from "@/enums/forma-entrega.enum";
import { MODALIDADE_LABEL, type Modalidade } from "@/enums/modalidade.enum";
import { formatKm, formatPeriod } from "@/lib/utils/format";
import { toOptions } from "@/lib/utils/to-options";
import type { ComboInscricaoFormValues } from "@/lib/validations/forms/combo-inscricao.schema";
import type { ComboDesafio } from "@/types/combo-publico.interface";

interface DesafioChoiceProps {
  desafio: ComboDesafio;
  index: number;
}

export function DesafioChoice({ desafio, index }: DesafioChoiceProps) {
  const { control, setValue } = useFormContext<ComboInscricaoFormValues>();
  const choice = useWatch({ control, name: `itens.${index}` });
  return (
    <fieldset className="bg-surface rounded-card flex min-w-0 flex-col gap-3 p-4">
      <legend className="sr-only">{desafio.nome}</legend>
      <div aria-hidden="true" className="flex items-center gap-3">
        <ProductArt ilustracao={desafio.capa.ilustracao} className="size-16 border-4" />
        <span className="min-w-0">
          <strong className="display block text-2xl leading-tight">{desafio.nome}</strong>
          <span className="text-muted">{formatPeriod(desafio.inicio, desafio.fim)}</span>
        </span>
      </div>
      <Field label="Meta">
        {(field) => (
          <Select
            {...field}
            value={String(choice.metaMetros)}
            options={desafio.metasMetros.map((meta) => ({ value: String(meta), label: formatKm(meta) }))}
            onChange={(event) => setValue(`itens.${index}.metaMetros`, Number(event.target.value))}
          />
        )}
      </Field>
      {desafio.modalidades.length > 1 && (
        <Field label="Modalidade">
          {(field) => (
            <Select
              {...field}
              value={choice.modalidade}
              options={toOptions(desafio.modalidades, MODALIDADE_LABEL)}
              onChange={(event) => setValue(`itens.${index}.modalidade`, event.target.value as Modalidade)}
            />
          )}
        </Field>
      )}
      {desafio.formasEntrega.length > 1 && (
        <Field label="Entrega da medalha">
          {(field) => (
            <Select
              {...field}
              value={choice.formaEntrega}
              options={toOptions(desafio.formasEntrega, FORMA_ENTREGA_LABEL)}
              onChange={(event) => setValue(`itens.${index}.formaEntrega`, event.target.value as FormaEntrega)}
            />
          )}
        </Field>
      )}
    </fieldset>
  );
}
