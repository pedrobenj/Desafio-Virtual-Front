import type { DesafioStatus } from "@/enums/desafio-status.enum";
import type { EntregaStatus } from "@/enums/entrega-status.enum";
import type { InscricaoStatus } from "@/enums/inscricao-status.enum";
import type { Tone } from "@/components/ui/badge";

export const inscricaoTone: Record<InscricaoStatus, Tone> = {
  pago: "success",
  aguardando_pagamento: "warning",
  cortesia: "courtesy",
  cancelado: "danger",
  reembolsado: "neutral",
};

export const desafioTone: Record<DesafioStatus, Tone> = {
  em_andamento: "highlight",
  em_breve: "info",
  finalizado: "neutral",
};

export const entregaTone: Record<EntregaStatus, Tone> = {
  pendente: "warning",
  separada: "info",
  enviada: "courtesy",
  entregue: "success",
};
