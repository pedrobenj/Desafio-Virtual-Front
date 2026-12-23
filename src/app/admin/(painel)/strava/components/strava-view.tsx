import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/ui/section-title";

/** Só explica. A integração depende de resposta escrita do Strava (CLAUDE.md, seção 11). */
export function StravaView() {
  return (
    <div className="flex max-w-2xl flex-col gap-4">
      <Card className="flex flex-col gap-3">
        <Badge tone="neutral" className="self-start">
          Desligado
        </Badge>
        <SectionTitle>Os km são lançados à mão</SectionTitle>
        <p>Cada pessoa registra os próprios km no painel, com foto quando o desafio exigir. Você também pode lançar por ela.</p>
        <Button asChild size="md" className="md:self-start">
          <Link href="/admin/registrar-km">Registrar km</Link>
        </Button>
      </Card>
      <Card className="flex flex-col gap-3">
        <SectionTitle>Por que não importa do Strava</SectionTitle>
        <p>As regras do Strava só deixam mostrar os dados de uma pessoa para ela mesma. Usar esses km no ranking ou aqui na administração pode violar o acordo.</p>
        <p className="text-muted">A importação só será avaliada depois de uma autorização por escrito do Strava.</p>
      </Card>
    </div>
  );
}
