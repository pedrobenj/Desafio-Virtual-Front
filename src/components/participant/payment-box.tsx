"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useMockMode } from "@/hooks/use-mock-mode";
import { formatInstant, formatMoney } from "@/lib/utils/format";
import type { HttpResponse } from "@/types/http.interface";
import type { Cobranca } from "@/types/inscricao.interface";

interface PaymentBoxProps {
  cobranca: Cobranca;
  valorCentavos: number;
  /** Só aparece com o mock: faz o papel do webhook. */
  simulate: () => Promise<HttpResponse<unknown>>;
  onSimulated: () => void;
}

export function PaymentBox({ cobranca, valorCentavos, simulate, onSimulated }: PaymentBoxProps) {
  const isMock = useMockMode();
  const simulation = useActionMutation(() => simulate(), { onSuccess: onSimulated });
  const { pix, urlCheckout } = cobranca;
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Código Pix copiado.");
    } catch {
      toast.error("Não deu para copiar. Toque e segure o código.");
    }
  };
  return (
    <Card className="flex flex-col gap-4">
      <strong className="display text-[44px] leading-none">{formatMoney(valorCentavos)}</strong>
      {pix && (
        <>
          <p>Copie o código e pague no app do seu banco, em Pix copia e cola.</p>
          <p className="bg-surface-muted rounded-xl p-3 font-mono text-sm break-all select-all">{pix.copiaECola}</p>
          <Button block onClick={() => void copy(pix.copiaECola)}>
            <Copy aria-hidden="true" /> Copiar código Pix
          </Button>
          <p className="text-muted">Vale até {formatInstant(pix.expiraEm)}.</p>
        </>
      )}
      {urlCheckout && (
        <Button asChild block>
          <a href={urlCheckout}>Pagar com cartão</a>
        </Button>
      )}
      <p role="status" className="text-muted">
        Esta tela atualiza sozinha quando o pagamento é confirmado.
      </p>
      {isMock && (
        <Button block variant="outline" size="md" isLoading={simulation.isPending} onClick={() => simulation.mutate(undefined)}>
          Simular pagamento (só no mock)
        </Button>
      )}
    </Card>
  );
}
