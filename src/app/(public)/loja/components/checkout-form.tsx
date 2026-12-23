"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { createPedidoAction } from "@/app/actions/publico.actions";
import { AddressFields } from "@/components/participant/address-fields";
import { PaymentMethodChoice } from "@/components/participant/payment-method-choice";
import { PersonFields } from "@/components/participant/person-fields";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useIdempotencyKey } from "@/hooks/use-idempotency-key";
import { phoneToE164 } from "@/lib/utils/parse";
import { emptyEndereco, toEnderecoRequest } from "@/lib/validations/forms/endereco.schema";
import { pedidoFormSchema, type PedidoFormValues } from "@/lib/validations/forms/pedido.schema";
import type { PedidoPublico, ProdutoVitrine } from "@/types/loja.interface";

interface CheckoutFormProps {
  itens: { produto: ProdutoVitrine; quantidade: number }[];
  onCreated: (pedido: PedidoPublico) => void;
}

export function CheckoutForm({ itens, onCreated }: CheckoutFormProps) {
  const idempotency = useIdempotencyKey();
  const form = useForm<PedidoFormValues>({
    resolver: zodResolver(pedidoFormSchema),
    defaultValues: { nome: "", whatsapp: "", ...emptyEndereco, formaPagamento: "pix" },
  });
  const forma = useWatch({ control: form.control, name: "formaPagamento" });
  const create = useActionMutation(
    (values: PedidoFormValues) =>
      createPedidoAction(
        {
          itens: itens.map((item) => ({ produtoId: item.produto.id, quantidade: item.quantidade })),
          participante: { nome: values.nome, whatsapp: phoneToE164(values.whatsapp) },
          endereco: toEnderecoRequest(values),
          formaPagamento: values.formaPagamento,
        },
        idempotency.current(),
      ),
    {
      silentError: true,
      onSuccess: onCreated,
      onError: (error) => {
        if ("status" in error && error.status !== 0) idempotency.renew();
      },
    },
  );
  const submit = form.handleSubmit((values) => create.mutate(values));
  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={(event) => void submit(event)} className="flex flex-col gap-4">
        <ul className="text-muted">
          {itens.map(({ produto, quantidade }) => (
            <li key={produto.id}>
              {quantidade}x {produto.nome}
            </li>
          ))}
        </ul>
        <PersonFields />
        <AddressFields />
        <PaymentMethodChoice value={forma} onChange={(value) => form.setValue("formaPagamento", value)} />
        <FormError>{create.error?.message}</FormError>
        <Button type="submit" block isLoading={create.isPending}>
          {create.isPending ? "Enviando..." : "Ir para o pagamento"}
        </Button>
      </form>
    </FormProvider>
  );
}
