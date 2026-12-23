"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { updateMedalhaAction } from "@/app/actions/admin-vendas.actions";
import { FormDialog } from "@/components/admin/form-dialog";
import { MoneyInput } from "@/components/admin/money-input";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { parseMoneyToCents } from "@/lib/utils/parse";
import { queryKeys } from "@/lib/utils/query-keys";
import { moneyToField } from "@/lib/validations/forms/configurar-desafio.schema";
import { medalhaFormSchema, type MedalhaFormValues } from "@/lib/validations/forms/venda.schema";
import type { Medalha } from "@/types/venda.interface";

interface MedalhaDialogProps {
  medalha: Medalha;
  onClose: () => void;
}

export function MedalhaDialog({ medalha, onClose }: MedalhaDialogProps) {
  const { register, handleSubmit, formState } = useForm<MedalhaFormValues>({
    resolver: zodResolver(medalhaFormSchema),
    defaultValues: { produzidas: String(medalha.produzidas), preco: moneyToField(medalha.precoCentavos) },
  });
  const save = useActionMutation(
    ({ produzidas, preco }: MedalhaFormValues) =>
      updateMedalhaAction(medalha.desafioId, { produzidas: Number(produzidas), precoCentavos: parseMoneyToCents(preco)! }),
    { invalidate: queryKeys.admin.all, successMessage: "Medalha atualizada.", silentError: true, onSuccess: onClose },
  );
  return (
    <FormDialog
      title={medalha.nome}
      error={save.error?.message}
      isSaving={save.isPending}
      onSubmit={() => void handleSubmit((values) => save.mutate(values))()}
      onClose={onClose}
    >
      <Field label="Quantidade produzida" hint={`${medalha.reservadas} já reservadas por inscrições.`} error={formState.errors.produzidas?.message}>
        {(field) => <Input {...field} inputMode="numeric" autoComplete="off" {...register("produzidas")} />}
      </Field>
      <Field label="Preço avulso (R$)" error={formState.errors.preco?.message}>
        {(field) => <MoneyInput {...field} registration={register("preco")} />}
      </Field>
    </FormDialog>
  );
}
