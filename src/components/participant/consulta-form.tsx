"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { consultarAction } from "@/app/actions/painel.actions";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useMockMode } from "@/hooks/use-mock-mode";
import { maskPhone } from "@/lib/utils/mask";
import { phoneToE164 } from "@/lib/utils/parse";
import { consultaFormSchema, type ConsultaFormValues } from "@/lib/validations/forms/consulta.schema";

export function ConsultaForm() {
  const router = useRouter();
  const isMock = useMockMode();
  const { register, handleSubmit, formState } = useForm<ConsultaFormValues>({
    resolver: zodResolver(consultaFormSchema),
    defaultValues: { whatsapp: "" },
  });
  const consulta = useActionMutation((values: ConsultaFormValues) => consultarAction(phoneToE164(values.whatsapp)), {
    silentError: true,
    onSuccess: ({ codigo }) => router.push(codigo ? `/painel/${codigo}` : "/painel"),
  });
  const isBusy = consulta.isPending || consulta.isSuccess;
  return (
    <form noValidate onSubmit={handleSubmit((values) => consulta.mutate(values))} className="flex flex-col gap-3">
      <Field
        label="WhatsApp"
        error={formState.errors.whatsapp?.message}
        hint={isMock ? "Dados de exemplo: use (85) 95550-0142." : undefined}
      >
        {(control) => (
          <Input
            {...control}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="(00) 00000-0000"
            {...register("whatsapp", {
              onChange: (event: { target: { value: string } }) => {
                event.target.value = maskPhone(event.target.value);
              },
            })}
          />
        )}
      </Field>
      <FormError>{consulta.error?.message}</FormError>
      <Button type="submit" block isLoading={isBusy}>
        <Search aria-hidden="true" /> {isBusy ? "Consultando..." : "Ver meu progresso"}
      </Button>
    </form>
  );
}
