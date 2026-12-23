"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { sendNotificacaoAction } from "@/app/actions/admin-comunicacao.actions";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Field } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useIdempotencyKey } from "@/hooks/use-idempotency-key";
import { pluralize } from "@/lib/utils/format";
import { fillTemplate } from "@/lib/utils/message-template";
import { queryKeys } from "@/lib/utils/query-keys";
import type { PublicoResumo } from "@/types/comunicacao.interface";

interface MensagemFormProps {
  desafioId: string;
  publico: PublicoResumo;
}

export function MensagemForm({ desafioId, publico }: MensagemFormProps) {
  const { quantidade, exemplo } = publico;
  const [mensagem, setMensagem] = useState(publico.modelo);
  const [isConfirming, setIsConfirming] = useState(false);
  const idempotency = useIdempotencyKey();
  const isTooShort = mensagem.trim().length < 3;
  const people = pluralize(quantidade, "pessoa", "pessoas");
  const send = useActionMutation(() => sendNotificacaoAction({ desafioId, publico: publico.publico, mensagem: mensagem.trim() }, idempotency.current()), {
    invalidate: queryKeys.admin.notificacoes,
    successMessage: (data) => `Envio simulado para ${pluralize(data.destinatarios, "pessoa", "pessoas")}.`,
    onSuccess: () => {
      idempotency.renew();
      setIsConfirming(false);
    },
    onError: () => setIsConfirming(false),
  });
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
      <Card className="flex flex-col gap-3">
        <Field label="Mensagem" hint="Use {nome}, {falta} e {desafio} para completar com os dados de cada pessoa." error={isTooShort ? "Escreva a mensagem." : undefined}>
          {(control) => (
            <Textarea
              {...control}
              rows={5}
              maxLength={1000}
              value={mensagem}
              onChange={(event) => {
                setMensagem(event.target.value);
                idempotency.renew();
              }}
            />
          )}
        </Field>
        <Button block disabled={!quantidade || isTooShort} onClick={() => setIsConfirming(true)}>
          <Send aria-hidden="true" /> {quantidade ? `Enviar para ${people}` : "Ninguém neste grupo agora"}
        </Button>
      </Card>
      {exemplo && (
        <section className="flex flex-col gap-2">
          <h2 className="font-semibold">Como {exemplo.nome} vai ver</h2>
          <p className="rounded-card rounded-tl-none bg-[#dcf8c6] p-4 break-words whitespace-pre-wrap text-[#10251a]">{fillTemplate(mensagem, exemplo)}</p>
        </section>
      )}
      <ConfirmDialog
        open={isConfirming}
        onOpenChange={setIsConfirming}
        title={`Enviar para ${people}?`}
        description="O envio é simulado: fica no histórico, mas ninguém recebe."
        confirmLabel="Enviar"
        isLoading={send.isPending}
        onConfirm={() => send.mutate(undefined)}
      />
    </div>
  );
}
