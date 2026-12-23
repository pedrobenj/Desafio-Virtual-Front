"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { configureDesafioAction } from "@/app/actions/admin-cadastros.actions";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { queryKeys } from "@/lib/utils/query-keys";
import {
  configurarFormSchema,
  toConfigurarForm,
  toConfigurarRequest,
  type ConfigurarFormValues,
} from "@/lib/validations/forms/configurar-desafio.schema";
import type { DesafioAdmin } from "@/types/desafio.interface";
import { GoalsSection } from "./goals-section";
import { PriceSection } from "./price-section";
import { RulesSection } from "./rules-section";

interface ConfigurarFormProps {
  desafio: DesafioAdmin;
}

export function ConfigurarForm({ desafio }: ConfigurarFormProps) {
  const router = useRouter();
  const form = useForm<ConfigurarFormValues>({
    resolver: zodResolver(configurarFormSchema),
    defaultValues: toConfigurarForm(desafio),
  });
  const save = useActionMutation((values: ConfigurarFormValues) => configureDesafioAction(desafio.id, toConfigurarRequest(values)), {
    invalidate: queryKeys.admin.all,
    successMessage: "Configuração salva.",
    silentError: true,
    onSuccess: () => router.push("/admin/desafios"),
  });
  const submit = form.handleSubmit((values) => save.mutate(values));
  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={(event) => void submit(event)} className="flex max-w-2xl flex-col gap-4">
        <h2 className="display text-[32px]">{desafio.nome}</h2>
        <GoalsSection />
        <PriceSection />
        <RulesSection />
        <FormError>{save.error?.message}</FormError>
        <Button type="submit" block isLoading={save.isPending}>
          {save.isPending ? "Salvando..." : "Salvar configuração"}
        </Button>
      </form>
    </FormProvider>
  );
}
