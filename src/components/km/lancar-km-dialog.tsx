"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { createRegistroAdminAction, deleteRegistroAdminAction } from "@/app/actions/admin-cadastros.actions";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useIdempotencyKey } from "@/hooks/use-idempotency-key";
import { firstName, formatKm } from "@/lib/utils/format";
import { emptyToNull, parseKmToMeters } from "@/lib/utils/parse";
import { queryKeys } from "@/lib/utils/query-keys";
import { undoToast } from "@/lib/utils/undo-toast";
import { createLancarKmSchema, type LancarKmFormValues } from "@/lib/validations/forms/lancar-km.schema";
import type { InscricaoAdmin } from "@/types/admin-inscricao.interface";
import type { MarcoPercentual } from "@/types/painel.interface";
import { KmInput } from "./km-input";

interface LancarKmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  inscricao: InscricaoAdmin;
  /** Marco mais alto que este lançamento atingiu, segundo a API. */
  onMilestone?: (milestone: MarcoPercentual) => void;
}

export function LancarKmDialog({ open, onOpenChange, inscricao, onMilestone }: LancarKmDialogProps) {
  const { participante, progresso, lancamento } = inscricao;
  const idempotency = useIdempotencyKey();
  const schema = useMemo(() => createLancarKmSchema(lancamento), [lancamento]);
  const form = useForm<LancarKmFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { km: "", data: lancamento.dataMaxima, observacao: "", motivo: "" },
  });
  const undo = useActionMutation(deleteRegistroAdminAction, {
    invalidate: queryKeys.admin.all,
    successMessage: "Lançamento desfeito.",
  });
  const save = useActionMutation(
    (values: LancarKmFormValues) =>
      createRegistroAdminAction(
        inscricao.id,
        {
          data: values.data,
          distanciaMetros: parseKmToMeters(values.km)!,
          observacao: emptyToNull(values.observacao),
          motivo: values.motivo,
        },
        idempotency.current(),
      ),
    {
      invalidate: queryKeys.admin.all,
      silentError: true,
      onSuccess: (result, values) => {
        idempotency.renew();
        const top = result.marcosNovos.at(-1);
        const text = `${values.km} km para ${firstName(participante.nome)}.${top ? ` Passou de ${top}%!` : ""}`;
        undoToast(text, () => undo.mutate(result.registroId));
        if (top) onMilestone?.(top);
        onOpenChange(false);
      },
      onError: (error) => {
        if ("status" in error && error.status !== 0) idempotency.renew();
      },
    },
  );
  const submit = form.handleSubmit((values) => save.mutate(values));
  const { errors } = form.formState;
  return (
    <ResponsiveDialog
      open={open}
      onOpenChange={onOpenChange}
      title={participante.nome}
      description={`${formatKm(progresso.distanciaMetros)} de ${formatKm(progresso.metaMetros)} no ${inscricao.desafio.nome}`}
    >
      <FormProvider {...form}>
        <form noValidate onSubmit={(event) => void submit(event)} className="flex flex-col gap-4">
          <KmInput />
          <Field label="Data" error={errors.data?.message}>
            {(control) => <Input {...control} type="date" min={lancamento.dataMinima} max={lancamento.dataMaxima} {...form.register("data")} />}
          </Field>
          <Field label="Motivo" error={errors.motivo?.message} hint="Fica gravado com o seu nome.">
            {(control) => <Input {...control} placeholder="Ex.: enviou o treino pelo WhatsApp" {...form.register("motivo")} />}
          </Field>
          <Field label="Observação (opcional)" error={errors.observacao?.message}>
            {(control) => <Input {...control} {...form.register("observacao")} />}
          </Field>
          <FormError>{save.error?.message}</FormError>
          <Button type="submit" block isLoading={save.isPending}>
            {save.isPending ? "Lançando..." : "Lançar km"}
          </Button>
        </form>
      </FormProvider>
    </ResponsiveDialog>
  );
}
