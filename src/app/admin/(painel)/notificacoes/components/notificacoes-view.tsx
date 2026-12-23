"use client";

import { useState } from "react";
import { DesafioScope } from "@/components/admin/desafio-scope";
import { Segmented } from "@/components/ui/segmented";
import { AutomaticasTab } from "./automaticas-tab";
import { EnviadasTab } from "./enviadas-tab";
import { EnviarTab } from "./enviar-tab";

const TABS = [
  { value: "enviar", label: "Enviar" },
  { value: "automaticas", label: "Automáticas" },
  { value: "enviadas", label: "Enviadas" },
] as const;

export function NotificacoesView() {
  const [tab, setTab] = useState<(typeof TABS)[number]["value"]>("enviar");
  return (
    <>
      <p className="bg-warning-soft text-warning-ink rounded-control px-4 py-3">
        <strong>Envio simulado.</strong> Nenhuma mensagem sai de verdade até existir um provedor oficial de WhatsApp.
      </p>
      <Segmented label="Notificações" options={TABS} value={tab} onChange={setTab} />
      {tab === "enviar" && <DesafioScope>{(desafio) => <EnviarTab key={desafio.id} desafioId={desafio.id} />}</DesafioScope>}
      {tab === "automaticas" && <AutomaticasTab />}
      {tab === "enviadas" && <EnviadasTab />}
    </>
  );
}
