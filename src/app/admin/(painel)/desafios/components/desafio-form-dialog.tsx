"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { saveDesafioAction, uploadCapaAction } from "@/app/actions/admin-cadastros.actions";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { ProgressBar } from "@/components/motion/progress-bar";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { queryKeys } from "@/lib/utils/query-keys";
import {
  DESAFIO_STEP_FIELDS,
  desafioFormSchema,
  toDesafioForm,
  toDesafioRequest,
  type DesafioFormValues,
} from "@/lib/validations/forms/desafio.schema";
import type { DesafioAdmin } from "@/types/desafio.interface";
import type { HttpResponse } from "@/types/http.interface";
import { DesafioStepAbout } from "./desafio-step-about";
import { DesafioStepDates } from "./desafio-step-dates";
import { DesafioStepOptions } from "./desafio-step-options";

type Step = 1 | 2 | 3;

interface DesafioFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  desafio: DesafioAdmin | null;
}

export function DesafioFormDialog({ open, onOpenChange, desafio }: DesafioFormDialogProps) {
  const [step, setStep] = useState<Step>(1);
  const [capa, setCapa] = useState<File | null>(null);
  const form = useForm<DesafioFormValues>({ resolver: zodResolver(desafioFormSchema), defaultValues: toDesafioForm(desafio) });
  const save = useActionMutation(
    async (values: DesafioFormValues): Promise<HttpResponse<DesafioAdmin>> => {
      let capaId: string | null = null;
      if (capa) {
        const data = new FormData();
        data.set("arquivo", capa);
        const upload = await uploadCapaAction(data);
        if (!upload.data) return { status: upload.status, code: upload.code, error: upload.error ?? "A imagem não foi enviada." };
        capaId = upload.data.id;
      }
      return saveDesafioAction(desafio?.id ?? null, toDesafioRequest(values, capaId));
    },
    {
      invalidate: queryKeys.admin.all,
      successMessage: desafio ? "Desafio atualizado." : "Desafio criado. Falta configurar metas e preço.",
      silentError: true,
      onSuccess: () => onOpenChange(false),
    },
  );
  const submit = form.handleSubmit((values) => save.mutate(values));
  const goNext = async () => {
    if (await form.trigger(DESAFIO_STEP_FIELDS[step], { shouldFocus: true })) setStep((step + 1) as Step);
  };
  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange} title={desafio ? "Editar desafio" : "Novo desafio"} description={`Passo ${step} de 3`}>
      <ProgressBar value={(step / 3) * 100} className="h-1.5 flex-none" />
      <FormProvider {...form}>
        <form
          noValidate
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (step === 3) void submit();
            else void goNext();
          }}
        >
          {step === 1 && <DesafioStepAbout capa={capa} onCapaChange={setCapa} />}
          {step === 2 && <DesafioStepDates />}
          {step === 3 && <DesafioStepOptions />}
          <FormError>{save.error?.message}</FormError>
          <div className="flex gap-2.5">
            {step > 1 && (
              <Button variant="outline" onClick={() => setStep((step - 1) as Step)} disabled={save.isPending}>
                Voltar
              </Button>
            )}
            <Button type="submit" className="flex-1" isLoading={save.isPending}>
              {step < 3 ? "Continuar" : save.isPending ? "Salvando..." : "Salvar desafio"}
            </Button>
          </div>
        </form>
      </FormProvider>
    </ResponsiveDialog>
  );
}
