"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { saveProdutoAction } from "@/app/actions/admin-vendas.actions";
import { FormDialog } from "@/components/admin/form-dialog";
import { MoneyInput } from "@/components/admin/money-input";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SwitchRow } from "@/components/ui/switch-row";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { parseMoneyToCents } from "@/lib/utils/parse";
import { queryKeys } from "@/lib/utils/query-keys";
import { moneyToField } from "@/lib/validations/forms/configurar-desafio.schema";
import { produtoFormSchema, type ProdutoFormValues } from "@/lib/validations/forms/venda.schema";
import type { ProdutoAdmin } from "@/types/loja.interface";

interface ProdutoFormDialogProps {
  produto: ProdutoAdmin | null;
  onClose: () => void;
}

export function ProdutoFormDialog({ produto, onClose }: ProdutoFormDialogProps) {
  const { register, control, handleSubmit, formState } = useForm<ProdutoFormValues>({
    resolver: zodResolver(produtoFormSchema),
    defaultValues: {
      nome: produto?.nome ?? "",
      preco: produto ? moneyToField(produto.precoCentavos) : "",
      estoque: produto ? String(produto.estoque) : "",
      ativo: produto?.ativo ?? true,
    },
  });
  const save = useActionMutation(
    ({ nome, preco, estoque, ativo }: ProdutoFormValues) =>
      saveProdutoAction(produto?.id ?? null, { nome, precoCentavos: parseMoneyToCents(preco)!, estoque: Number(estoque), ativo }),
    { invalidate: queryKeys.admin.produtos, successMessage: "Produto salvo.", silentError: true, onSuccess: onClose },
  );
  return (
    <FormDialog
      title={produto ? "Editar produto" : "Novo produto"}
      error={save.error?.message}
      isSaving={save.isPending}
      onSubmit={() => void handleSubmit((values) => save.mutate(values))()}
      onClose={onClose}
    >
      <Field label="Nome do produto" error={formState.errors.nome?.message}>
        {(field) => <Input {...field} autoComplete="off" {...register("nome")} />}
      </Field>
      <div className="grid grid-cols-2 items-start gap-3">
        <Field label="Preço (R$)" error={formState.errors.preco?.message}>
          {(field) => <MoneyInput {...field} registration={register("preco")} />}
        </Field>
        <Field label="Estoque" error={formState.errors.estoque?.message}>
          {(field) => <Input {...field} inputMode="numeric" autoComplete="off" {...register("estoque")} />}
        </Field>
      </div>
      <Controller control={control} name="ativo" render={({ field }) => <SwitchRow label="À venda" checked={field.value} onCheckedChange={field.onChange} />} />
    </FormDialog>
  );
}
