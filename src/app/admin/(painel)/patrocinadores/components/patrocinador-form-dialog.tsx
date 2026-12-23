"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { savePatrocinadorAction, uploadLogoAction } from "@/app/actions/admin-patrocinadores.actions";
import { FormDialog } from "@/components/admin/form-dialog";
import { ImageField } from "@/components/admin/image-field";
import { ChipGroup } from "@/components/ui/chip-group";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SwitchRow } from "@/components/ui/switch-row";
import { NIVEL_PATROCINIO, NIVEL_PATROCINIO_LABEL } from "@/enums/nivel-patrocinio.enum";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useMockMode } from "@/hooks/use-mock-mode";
import { queryKeys } from "@/lib/utils/query-keys";
import {
  patrocinadorFormSchema,
  toPatrocinadorForm,
  toPatrocinadorRequest,
  type PatrocinadorFormValues,
} from "@/lib/validations/forms/patrocinador.schema";
import type { HttpResponse } from "@/types/http.interface";
import type { PatrocinadorAdmin } from "@/types/patrocinador.interface";

interface PatrocinadorFormDialogProps {
  patrocinador: PatrocinadorAdmin | null;
  onClose: () => void;
}

export function PatrocinadorFormDialog({ patrocinador, onClose }: PatrocinadorFormDialogProps) {
  const isMock = useMockMode();
  const [logo, setLogo] = useState<File | null>(null);
  const { register, control, handleSubmit, formState } = useForm<PatrocinadorFormValues>({
    resolver: zodResolver(patrocinadorFormSchema),
    defaultValues: toPatrocinadorForm(patrocinador),
  });
  const save = useActionMutation(
    async (values: PatrocinadorFormValues): Promise<HttpResponse<PatrocinadorAdmin>> => {
      let logoId: string | null = null;
      if (logo) {
        const data = new FormData();
        data.set("arquivo", logo);
        const upload = await uploadLogoAction(data);
        if (!upload.data) return { status: upload.status, code: upload.code, error: upload.error ?? "O logo não foi enviado." };
        logoId = upload.data.id;
      }
      return savePatrocinadorAction(patrocinador?.id ?? null, toPatrocinadorRequest(values, logoId));
    },
    { invalidate: queryKeys.admin.patrocinadores, successMessage: "Patrocinador salvo.", silentError: true, onSuccess: onClose },
  );
  return (
    <FormDialog
      title={patrocinador ? "Editar patrocinador" : "Novo patrocinador"}
      error={save.error?.message}
      isSaving={save.isPending}
      onSubmit={() => void handleSubmit((values) => save.mutate(values))()}
      onClose={onClose}
    >
      <Field label="Nome da marca" error={formState.errors.nome?.message}>
        {(field) => <Input {...field} autoComplete="off" {...register("nome")} />}
      </Field>
      <Controller
        control={control}
        name="nivel"
        render={({ field }) => (
          <ChipGroup
            wrap
            label="Nível"
            options={NIVEL_PATROCINIO.map((value) => ({ value, label: NIVEL_PATROCINIO_LABEL[value] }))}
            isSelected={(value) => value === field.value}
            onSelect={field.onChange}
          />
        )}
      />
      <Field label="Site (opcional)" error={formState.errors.site?.message}>
        {(field) => <Input {...field} type="url" inputMode="url" autoCapitalize="none" placeholder="www.marca.com.br" {...register("site")} />}
      </Field>
      <ImageField
        label={patrocinador?.logoUrl ? "Trocar o logo" : "Escolher o logo"}
        file={logo}
        hint={isMock ? "Nos dados de exemplo o logo não fica guardado: o site mostra o nome." : "Fundo transparente ou branco. JPG, PNG ou WEBP, até 5 MB."}
        onChange={setLogo}
      />
      <Controller
        control={control}
        name="ativo"
        render={({ field }) => <SwitchRow label="Mostrar no site" checked={field.value} onCheckedChange={field.onChange} />}
      />
    </FormDialog>
  );
}
