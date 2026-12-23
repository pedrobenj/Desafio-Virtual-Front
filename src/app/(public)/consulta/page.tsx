import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { ConsultaForm } from "@/components/participant/consulta-form";

export const metadata: Metadata = { title: "Consultar meu desafio" };

export default function ConsultaPage() {
  return (
    <PageShell narrow>
      <h1 className="display text-[38px]">Consultar meu desafio</h1>
      <p className="text-muted text-[17px]">Digite o WhatsApp que você usou na inscrição. Sem login e sem senha.</p>
      <ConsultaForm />
    </PageShell>
  );
}
