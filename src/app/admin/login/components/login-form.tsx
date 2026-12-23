"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { loginAction, startGoogleAction } from "@/app/actions/administracao.actions";
import { GoogleIcon } from "@/components/brand/google-icon";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { FormError } from "@/components/ui/form-error";
import { IconInput } from "@/components/ui/icon-input";
import { PasswordInput } from "@/components/ui/password-input";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useMockMode } from "@/hooks/use-mock-mode";
import { loginRequestSchema } from "@/lib/validations/contract/administracao.schema";
import type { LoginRequest } from "@/types/administracao.interface";
import { DemoAccess } from "./demo-access";

export function LoginForm() {
  const router = useRouter();
  const isMock = useMockMode();
  const { register, handleSubmit, setValue, formState } = useForm<LoginRequest>({
    resolver: zodResolver(loginRequestSchema),
    defaultValues: { email: "", senha: "" },
  });
  const login = useActionMutation(loginAction, { silentError: true, onSuccess: () => router.replace("/admin") });
  const google = useActionMutation(() => startGoogleAction(), {
    silentError: true,
    onSuccess: ({ url }) => window.location.assign(url),
  });
  const isBusy = login.isPending || login.isSuccess;
  return (
    <form noValidate onSubmit={handleSubmit((values) => login.mutate(values))} className="flex flex-col gap-4">
      <Field label="E-mail" error={formState.errors.email?.message}>
        {(control) => (
          <IconInput {...control} icon={Mail} type="email" inputMode="email" autoCapitalize="none" autoComplete="username" placeholder="voce@exemplo.com" {...register("email")} />
        )}
      </Field>
      <Field label="Senha" error={formState.errors.senha?.message}>
        {(control) => <PasswordInput {...control} autoComplete="current-password" {...register("senha")} />}
      </Field>
      <FormError>{login.error?.message ?? google.error?.message}</FormError>
      <Button type="submit" block isLoading={isBusy}>
        {isBusy ? (
          "Entrando..."
        ) : (
          <>
            Entrar <ArrowRight aria-hidden="true" />
          </>
        )}
      </Button>
      <div className="text-muted flex items-center gap-3">
        <span className="bg-line h-px flex-1" />
        ou
        <span className="bg-line h-px flex-1" />
      </div>
      <Button block variant="outline" isLoading={google.isPending} onClick={() => google.mutate(undefined)}>
        {!google.isPending && <GoogleIcon className="size-5" />} Continuar com Google
      </Button>
      {isMock && (
        <DemoAccess
          onFill={() => {
            setValue("email", "admin@exemplo.com", { shouldValidate: true });
            setValue("senha", "desafio123", { shouldValidate: true });
          }}
        />
      )}
    </form>
  );
}
