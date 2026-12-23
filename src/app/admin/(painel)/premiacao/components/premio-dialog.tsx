"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { updatePremioAction } from "@/app/actions/admin-resultados.actions";
import { FormDialog } from "@/components/admin/form-dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { queryKeys } from "@/lib/utils/query-keys";
import { premioFormSchema, type PremioFormValues } from "@/lib/validations/forms/premio.schema";
import type { Colocado, Premiacao } from "@/types/resultado.interface";

interface PremioDialogProps {
  colocado: Colocado;
  premiacao: Premiacao;
  onClose: () => void;
}

export function PremioDialog({ colocado, premiacao, onClose }: PremioDialogProps) {
  const { metaMetros, modalidade, desafio } = premiacao;
  const { register, handleSubmit, formState } = useForm<PremioFormValues>({
    resolver: zodResolver(premioFormSchema),
    defaultValues: { premio: colocado.premio },
  });
  const save = useActionMutation(
    ({ premio }: PremioFormValues) => updatePremioAction(desafio.id, colocado.posicao, { metaMetros, modalidade, premio }),
    { invalidate: queryKeys.admin.all, successMessage: "Prêmio atualizado.", silentError: true, onSuccess: onClose },
  );
  return (
    <FormDialog
      title={`Prêmio do ${colocado.posicao}º lugar`}
      error={save.error?.message}
      isSaving={save.isPending}
      onSubmit={() => void handleSubmit((values) => save.mutate(values))()}
      onClose={onClose}
    >
      <Field label="Prêmio" error={formState.errors.premio?.message}>
        {(field) => <Input {...field} {...register("premio")} />}
      </Field>
    </FormDialog>
  );
}
