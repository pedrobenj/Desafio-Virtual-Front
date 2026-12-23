"use client";

import { Image as ImageIcon } from "lucide-react";
import { useId, useState } from "react";
import { useFormContext } from "react-hook-form";
import { Field } from "@/components/ui/field";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { IMAGE_ACCEPT, imageError } from "@/lib/utils/image-file";
import type { DesafioFormValues } from "@/lib/validations/forms/desafio.schema";

interface DesafioStepAboutProps {
  capa: File | null;
  onCapaChange: (file: File | null) => void;
}

export function DesafioStepAbout({ capa, onCapaChange }: DesafioStepAboutProps) {
  const id = useId();
  const [fileError, setFileError] = useState<string>();
  const { register, formState } = useFormContext<DesafioFormValues>();
  return (
    <>
      <Field label="Nome" error={formState.errors.nome?.message}>
        {(control) => <Input {...control} placeholder="Desafio..." {...register("nome")} />}
      </Field>
      <Field label="Descrição" error={formState.errors.descricao?.message}>
        {(control) => <Textarea {...control} rows={3} {...register("descricao")} />}
      </Field>
      <Field label="Link do grupo de WhatsApp (opcional)" error={formState.errors.grupoWhatsapp?.message}>
        {(control) => <Input {...control} type="url" inputMode="url" placeholder="https://chat.whatsapp.com/..." {...register("grupoWhatsapp")} />}
      </Field>
      <label
        htmlFor={id}
        className="border-line rounded-control focus-within:outline-sky flex min-h-24 cursor-pointer flex-col items-center justify-center gap-1 border-2 border-dashed p-3 text-center focus-within:outline-3"
      >
        <ImageIcon className="size-7" aria-hidden="true" />
        <span className="max-w-full truncate font-semibold">{capa?.name ?? "Escolher imagem de capa"}</span>
        <span className="text-muted text-[15px]">JPG, PNG ou WEBP, até 5 MB</span>
        <input
          id={id}
          type="file"
          accept={IMAGE_ACCEPT}
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            const message = file ? imageError(file) : undefined;
            setFileError(message);
            onCapaChange(message ? null : file);
          }}
        />
      </label>
      <FormError>{fileError}</FormError>
    </>
  );
}
