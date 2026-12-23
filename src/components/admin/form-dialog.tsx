"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";

interface FormDialogProps {
  title: string;
  description?: string;
  error?: string;
  isSaving: boolean;
  submitLabel?: string;
  onSubmit: () => void;
  onClose: () => void;
  children: ReactNode;
}

/** Moldura dos cadastros do admin: título, campos, erro e um botão. */
export function FormDialog({ title, description, error, isSaving, submitLabel = "Salvar", onSubmit, onClose, children }: FormDialogProps) {
  return (
    <ResponsiveDialog open onOpenChange={(open) => !open && onClose()} title={title} description={description}>
      <form
        noValidate
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        {children}
        <FormError>{error}</FormError>
        <Button type="submit" block isLoading={isSaving}>
          {isSaving ? "Salvando..." : submitLabel}
        </Button>
      </form>
    </ResponsiveDialog>
  );
}
