"use client";

import { Image as ImageIcon } from "lucide-react";
import { useId, useState } from "react";
import { FormError } from "@/components/ui/form-error";
import { IMAGE_ACCEPT, imageError } from "@/lib/utils/image-file";

interface ImageFieldProps {
  label: string;
  file: File | null;
  hint?: string;
  onChange: (file: File | null) => void;
}

export function ImageField({ label, file, hint = "JPG, PNG ou WEBP, até 5 MB", onChange }: ImageFieldProps) {
  const id = useId();
  const [error, setError] = useState<string>();
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="border-line rounded-control focus-within:outline-sky flex min-h-24 cursor-pointer flex-col items-center justify-center gap-1 border-2 border-dashed p-3 text-center focus-within:outline-3"
      >
        <ImageIcon className="size-7" aria-hidden="true" />
        <span className="max-w-full truncate font-semibold">{file?.name ?? label}</span>
        <span className="text-muted text-[15px]">{hint}</span>
        <input
          id={id}
          type="file"
          accept={IMAGE_ACCEPT}
          className="sr-only"
          onChange={(event) => {
            const next = event.target.files?.[0] ?? null;
            const message = next ? imageError(next) : undefined;
            setError(message);
            onChange(message ? null : next);
          }}
        />
      </label>
      <FormError>{error}</FormError>
    </div>
  );
}
