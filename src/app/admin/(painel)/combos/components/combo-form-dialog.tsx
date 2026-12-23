"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, useWatch } from "react-hook-form";
import { saveComboAction } from "@/app/actions/admin-vendas.actions";
import { FormDialog } from "@/components/admin/form-dialog";
import { MoneyInput } from "@/components/admin/money-input";
import { CheckboxRow } from "@/components/ui/checkbox-row";
import { Field } from "@/components/ui/field";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { SwitchRow } from "@/components/ui/switch-row";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useDesafiosAdmin } from "@/hooks/data/use-desafios-admin";
import { formatMoney } from "@/lib/utils/format";
import { parseMoneyToCents } from "@/lib/utils/parse";
import { queryKeys } from "@/lib/utils/query-keys";
import { toggleItem } from "@/lib/utils/toggle-item";
import { moneyToField } from "@/lib/validations/forms/configurar-desafio.schema";
import { comboFormSchema, type ComboFormValues } from "@/lib/validations/forms/venda.schema";
import type { Combo } from "@/types/venda.interface";

interface ComboFormDialogProps {
  combo: Combo | null;
  onClose: () => void;
}

export function ComboFormDialog({ combo, onClose }: ComboFormDialogProps) {
  const desafios = useDesafiosAdmin();
  const { register, control, handleSubmit, formState } = useForm<ComboFormValues>({
    resolver: zodResolver(comboFormSchema),
    defaultValues: {
      nome: combo?.nome ?? "",
      desafioIds: combo?.desafios.map((desafio) => desafio.id) ?? [],
      preco: combo ? moneyToField(combo.precoCentavos) : "",
      ativo: combo?.ativo ?? true,
    },
  });
  const selectedIds = useWatch({ control, name: "desafioIds" });
  const separate = (desafios.data ?? []).reduce((sum, item) => (selectedIds.includes(item.id) ? sum + item.precoCentavos : sum), 0);
  const save = useActionMutation(
    ({ preco, ...values }: ComboFormValues) => saveComboAction(combo?.id ?? null, { ...values, precoCentavos: parseMoneyToCents(preco)! }),
    { invalidate: queryKeys.admin.all, successMessage: "Combo salvo.", silentError: true, onSuccess: onClose },
  );
  return (
    <FormDialog
      title={combo ? "Editar combo" : "Novo combo"}
      error={save.error?.message}
      isSaving={save.isPending}
      onSubmit={() => void handleSubmit((values) => save.mutate(values))()}
      onClose={onClose}
    >
      <Field label="Nome do combo" error={formState.errors.nome?.message}>
        {(field) => <Input {...field} autoComplete="off" {...register("nome")} />}
      </Field>
      <fieldset>
        <legend className="mb-1 font-semibold">Desafios do combo</legend>
        <QueryState query={desafios} skeleton={<SkeletonList count={3} itemClassName="h-11" />}>
          {(items) => (
            <Controller
              control={control}
              name="desafioIds"
              render={({ field }) => (
                <>
                  {items.map((item) => (
                    <CheckboxRow
                      key={item.id}
                      label={`${item.nome}, ${formatMoney(item.precoCentavos)}`}
                      checked={field.value.includes(item.id)}
                      onChange={() => field.onChange(toggleItem(field.value, item.id))}
                    />
                  ))}
                </>
              )}
            />
          )}
        </QueryState>
        <FormError>{formState.errors.desafioIds?.message}</FormError>
      </fieldset>
      <Field
        label="Preço do combo (R$)"
        hint={separate > 0 ? `Separados custam ${formatMoney(separate)}.` : undefined}
        error={formState.errors.preco?.message}
      >
        {(field) => <MoneyInput {...field} registration={register("preco")} />}
      </Field>
      <Controller control={control} name="ativo" render={({ field }) => <SwitchRow label="À venda" checked={field.value} onCheckedChange={field.onChange} />} />
    </FormDialog>
  );
}
