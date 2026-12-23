"use client";

import { Camera } from "lucide-react";
import { useId } from "react";
import { FormError } from "@/components/ui/form-error";
import { IMAGE_ACCEPT, imageError } from "@/lib/utils/image-file";

interface PhotoFieldProps {
  isRequired: boolean;
  file: File | null;
  error?: string;
  onChange: (file: File | null, error?: string) => void;
}

export function PhotoField({ isRequired, file, error, onChange }: PhotoFieldProps) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="border-line rounded-control focus-within:outline-sky flex min-h-14 cursor-pointer items-center gap-3 border-[1.5px] border-dashed px-4 font-semibold focus-within:outline-3"
      >
        <Camera className="size-6 flex-none" aria-hidden="true" />
        <span className="min-w-0 truncate">{file?.name ?? (isRequired ? "Foto do treino" : "Foto do treino (opcional)")}</span>
        <input
          id={id}
          type="file"
          accept={IMAGE_ACCEPT}
          className="sr-only"
          onChange={(event) => {
            const next = event.target.files?.[0] ?? null;
            const message = next ? imageError(next) : undefined;
            onChange(message ? null : next, message);
          }}
        />
      </label>
      <FormError>{error}</FormError>
    </div>
  );
}
