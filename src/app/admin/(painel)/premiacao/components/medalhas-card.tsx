"use client";

import { useRouter } from "next/navigation";
import { ProgressBar } from "@/components/motion/progress-bar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/ui/section-title";
import { pluralize } from "@/lib/utils/format";
import { useRelatorioStore } from "@/stores/relatorio.store";
import type { Premiacao } from "@/types/resultado.interface";

interface MedalhasCardProps {
  medalhas: Premiacao["medalhas"];
}

export function MedalhasCard({ medalhas: { concluintes, entregues } }: MedalhasCardProps) {
  const router = useRouter();
  const setTab = useRelatorioStore((state) => state.setTab);
  return (
    <Card className="flex flex-col gap-2.5">
      <SectionTitle>Medalha para quem concluiu</SectionTitle>
      <p>{pluralize(concluintes, "pessoa bateu a meta", "pessoas bateram a meta")} neste desafio.</p>
      <ProgressBar value={concluintes ? (entregues / concluintes) * 100 : 0} label="Medalhas entregues" barClassName="bg-success" />
      <p className="text-muted">
        {entregues} de {pluralize(concluintes, "medalha entregue", "medalhas entregues")}.
      </p>
      <Button
        variant="outline"
        size="md"
        className="md:self-start"
        onClick={() => {
          setTab("entregas");
          router.push("/admin/relatorios");
        }}
      >
        Abrir entregas por cidade
      </Button>
    </Card>
  );
}
