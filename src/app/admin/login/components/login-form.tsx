"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { loginAction, startGoogleAction } from "@/app/actions/administracao.actions";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useMockMode } from "@/hooks/use-mock-mode";
import { loginRequestSchema } from "@/lib/validations/contract/administracao.schema";
import type { LoginRequest } from "@/types/administracao.interface";

export function LoginForm() {
  const router = useRouter();
  const isMock = useMockMode();
  const { register, handleSubmit, formState } = useForm<LoginRequest>({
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
          <Input {...control} type="email" inputMode="email" autoComplete="username" placeholder="voce@exemplo.com" {...register("email")} />
        )}
      </Field>
      <Field
        label="Senha"
        error={formState.errors.senha?.message}
        hint={isMock ? "Dados de exemplo: admin@exemplo.com e desafio123." : undefined}
      >
        {(control) => <Input {...control} type="password" autoComplete="current-password" {...register("senha")} />}
      </Field>
      <FormError>{login.error?.message ?? google.error?.message}</FormError>
      <Button type="submit" block isLoading={isBusy}>
        {isBusy ? "Entrando..." : "Entrar"}
      </Button>
      <Button block variant="outline" isLoading={google.isPending} onClick={() => google.mutate(undefined)}>
        Continuar com Google
      </Button>
    </form>
  );
}
