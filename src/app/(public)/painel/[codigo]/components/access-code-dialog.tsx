"use client";

import { useEffect, useRef, useState } from "react";
import { sendCodigoAction, validateCodigoAction } from "@/app/actions/painel.actions";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useMockMode } from "@/hooks/use-mock-mode";
import { onlyDigits } from "@/lib/utils/parse";

interface AccessCodeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirmed: () => void;
}

export function AccessCodeDialog({ open, onOpenChange, onConfirmed }: AccessCodeDialogProps) {
  const isMock = useMockMode();
  const [code, setCode] = useState("");
  const send = useActionMutation(() => sendCodigoAction(), { silentError: true });
  const validate = useActionMutation(validateCodigoAction, {
    silentError: true,
    onSuccess: () => {
      setCode("");
      onConfirmed();
    },
  });
  const { mutate: sendCode } = send;
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open && !wasOpen.current) sendCode(undefined);
    wasOpen.current = open;
  }, [open, sendCode]);

  return (
    <ResponsiveDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Confirme que é você"
      description={
        send.data
          ? `Enviamos um código de 6 dígitos para ${send.data.destinoMascarado}. Assim ninguém mexe nos seus km.`
          : "Para mudar seus km, enviamos um código ao seu WhatsApp."
      }
    >
      <form
        noValidate
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (code.length === 6) validate.mutate(code);
        }}
      >
        <Field label="Código" error={validate.error?.message ?? send.error?.message} hint={isMock ? "Dados de exemplo: use 123456." : undefined}>
          {(control) => (
            <Input
              {...control}
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="000000"
              value={code}
              onChange={(event) => setCode(onlyDigits(event.target.value).slice(0, 6))}
              className="text-center text-3xl font-bold tracking-[.35em]"
            />
          )}
        </Field>
        <Button type="submit" block disabled={code.length !== 6} isLoading={validate.isPending}>
          Confirmar
        </Button>
        <Button variant="ghost" size="md" block isLoading={send.isPending} onClick={() => send.mutate(undefined)}>
          Enviar de novo
        </Button>
        {send.isError && <FormError>O código não foi enviado.</FormError>}
      </form>
    </ResponsiveDialog>
  );
}
