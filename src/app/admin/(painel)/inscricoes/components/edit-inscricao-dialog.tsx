"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { updateInscricaoAction } from "@/app/actions/admin-cadastros.actions";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { Select } from "@/components/ui/select";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useDesafiosAdmin } from "@/hooks/data/use-desafios-admin";
import { formatKm } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import { editarInscricaoFormSchema, type EditarInscricaoFormValues } from "@/lib/validations/forms/editar-inscricao.schema";
import type { InscricaoAdmin } from "@/types/admin-inscricao.interface";

interface EditInscricaoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  inscricao: InscricaoAdmin;
}

export function EditInscricaoDialog({ open, onOpenChange, inscricao }: EditInscricaoDialogProps) {
  const desafios = useDesafiosAdmin();
  const { register, control, handleSubmit, setValue, formState } = useForm<EditarInscricaoFormValues>({
    resolver: zodResolver(editarInscricaoFormSchema),
    defaultValues: {
      nome: inscricao.participante.nome,
      desafioId: inscricao.desafio.id,
      metaMetros: String(inscricao.progresso.metaMetros),
    },
  });
  const [desafioId, meta] = useWatch({ control, name: ["desafioId", "metaMetros"] });
  const selected = desafios.data?.find((item) => item.id === desafioId);
  // A meta atual continua na lista mesmo se o desafio deixou de oferecê-la.
  const isSameChallenge = desafioId === inscricao.desafio.id;
  const metas = [...new Set([...(selected?.metasMetros ?? []), ...(isSameChallenge ? [inscricao.progresso.metaMetros] : [])])].sort((a, b) => a - b);
  const save = useActionMutation(
    (values: EditarInscricaoFormValues) =>
      updateInscricaoAction(inscricao.id, { nome: values.nome, desafioId: values.desafioId, metaMetros: Number(values.metaMetros) }),
    {
      invalidate: queryKeys.admin.all,
      successMessage: "Inscrição atualizada.",
      silentError: true,
      onSuccess: () => onOpenChange(false),
    },
  );
  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange} title="Editar inscrição">
      <form noValidate onSubmit={handleSubmit((values) => save.mutate(values))} className="flex flex-col gap-4">
        <Field label="Nome" error={formState.errors.nome?.message}>
          {(field) => <Input {...field} autoComplete="off" {...register("nome")} />}
        </Field>
        <Field label="Desafio" error={formState.errors.desafioId?.message}>
          {(field) => (
            <Select
              {...field}
              value={desafioId}
              options={desafios.data?.map((item) => ({ value: item.id, label: item.nome })) ?? [{ value: inscricao.desafio.id, label: inscricao.desafio.nome }]}
              onChange={(event) => {
                setValue("desafioId", event.target.value);
                setValue("metaMetros", "");
              }}
            />
          )}
        </Field>
        <Field label="Meta" error={formState.errors.metaMetros?.message}>
          {(field) => (
            <Select
              {...field}
              value={meta}
              placeholder="Escolha"
              options={metas.map((value) => ({ value: String(value), label: formatKm(value) }))}
              onChange={(event) => setValue("metaMetros", event.target.value, { shouldValidate: true })}
            />
          )}
        </Field>
        <FormError>{save.error?.message}</FormError>
        <Button type="submit" block isLoading={save.isPending}>
          Salvar
        </Button>
      </form>
    </ResponsiveDialog>
  );
}
