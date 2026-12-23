"use client";

import { MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { useMockMode } from "@/hooks/use-mock-mode";
import { onlyDigits } from "@/lib/utils/parse";
import { Button } from "./button";

interface WhatsappButtonProps {
  name: string;
  phone: string;
  message?: string;
  /** Sem rótulo visível, vira botão de ícone. */
  label?: string;
}

/** Abre `wa.me` com a mensagem pronta. Com o mock, nunca abre conversa. */
export function WhatsappButton({ name, phone, message = "", label }: WhatsappButtonProps) {
  const isMock = useMockMode();
  const open = () => {
    if (isMock) {
      toast.info(`Aqui abriria o WhatsApp de ${name}.`);
      return;
    }
    const url = `https://wa.me/${onlyDigits(phone)}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };
  return (
    <Button
      variant="soft"
      size={label ? "md" : "icon"}
      block={Boolean(label)}
      aria-label={label ? undefined : `Abrir WhatsApp de ${name}`}
      onClick={open}
      className="bg-success-soft text-success-ink"
    >
      <MessageCircle aria-hidden="true" />
      {label}
    </Button>
  );
}
