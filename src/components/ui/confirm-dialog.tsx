"use client";

import { Button } from "./button";
import { ResponsiveDialog } from "./responsive-dialog";

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel: string;
  isDestructive?: boolean;
  isLoading?: boolean;
  onConfirm: () => void;
}

export function ConfirmDialog({ open, onOpenChange, title, description, confirmLabel, isDestructive, isLoading, onConfirm }: ConfirmDialogProps) {
  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange} title={title} description={description}>
      <Button block variant={isDestructive ? "danger" : "primary"} isLoading={isLoading} onClick={onConfirm}>
        {confirmLabel}
      </Button>
      <Button block variant="outline" size="md" onClick={() => onOpenChange(false)}>
        Cancelar
      </Button>
    </ResponsiveDialog>
  );
}
