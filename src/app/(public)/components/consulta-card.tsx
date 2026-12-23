import { ConsultaForm } from "@/components/participant/consulta-form";
import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/ui/section-title";

export function ConsultaCard() {
  return (
    <Card className="flex flex-col gap-3 p-[18px]">
      <SectionTitle className="text-[28px]">Consultar meu desafio</SectionTitle>
      <p className="text-muted">Digite o WhatsApp da inscrição. Sem login e sem senha.</p>
      <ConsultaForm />
    </Card>
  );
}
