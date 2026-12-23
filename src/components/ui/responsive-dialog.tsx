"use client";

import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import type { ReactNode } from "react";
import { Drawer } from "vaul";
import { useCloseOnRouteChange } from "@/hooks/use-close-on-route-change";
import { useMediaQuery } from "@/hooks/use-media-query";

interface ResponsiveDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: ReactNode;
  children: ReactNode;
}

/** Gaveta no celular e janela no computador, com o mesmo conteúdo. */
export function ResponsiveDialog({ open, onOpenChange, title, description, children }: ResponsiveDialogProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  useCloseOnRouteChange(() => onOpenChange(false));

  if (isDesktop) {
    return (
      <Dialog.Root open={open} onOpenChange={onOpenChange}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#0a081e]/70" />
          <Dialog.Content
            {...(description ? {} : { "aria-describedby": undefined })}
            className="bg-surface text-ink fixed top-1/2 left-1/2 z-50 flex max-h-[88dvh] w-[calc(100%-3rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col gap-4 overflow-y-auto rounded-[28px] p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <Dialog.Title className="display text-[28px]">{title}</Dialog.Title>
              <Dialog.Close aria-label="Fechar" className="bg-surface-muted -mt-1 -mr-1 grid size-11 flex-none place-items-center rounded-[14px]">
                <X className="size-5" aria-hidden="true" />
              </Dialog.Close>
            </div>
            {description && <Dialog.Description className="text-muted -mt-2">{description}</Dialog.Description>}
            {children}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    );
  }
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} repositionInputs={false}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-[#0a081e]/70" />
        <Drawer.Content
          {...(description ? {} : { "aria-describedby": undefined })}
          className="bg-surface text-ink fixed inset-x-0 bottom-0 z-50 flex max-h-[92dvh] flex-col rounded-t-[28px] outline-none"
        >
          <Drawer.Handle className="!bg-line !mt-3 flex-none" />
          <div className="flex flex-col gap-4 overflow-y-auto px-5 pt-3 pb-[max(1.75rem,env(safe-area-inset-bottom))]">
            <Drawer.Title className="display text-[28px]">{title}</Drawer.Title>
            {description && <Drawer.Description className="text-muted -mt-2">{description}</Drawer.Description>}
            {children}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
