"use client";

import { MessageCircle, Share2, Trophy } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useMockMode } from "@/hooks/use-mock-mode";
import type { PainelDetalhe } from "@/types/painel.interface";

interface PainelActionsProps {
  painel: PainelDetalhe;
  onShare: () => void;
}

export function PainelActions({ painel, onShare }: PainelActionsProps) {
  const isMock = useMockMode();
  const { grupoWhatsapp, rankingPublico, slug, status } = painel.desafio;
  const openGroup = () => {
    if (isMock || !grupoWhatsapp) toast.info("Aqui abriria o grupo do WhatsApp.");
    else window.open(grupoWhatsapp, "_blank", "noopener,noreferrer");
  };
  return (
    <div className="flex flex-wrap gap-2.5 *:flex-1 *:basis-[45%]">
      {grupoWhatsapp && (
        <Button variant="whatsapp" className="px-2.5 text-base" onClick={openGroup}>
          <MessageCircle aria-hidden="true" /> Grupo
        </Button>
      )}
      <Button variant="outline" className="px-2.5 text-base" onClick={onShare}>
        <Share2 aria-hidden="true" /> Compartilhar
      </Button>
      {rankingPublico && status !== "em_breve" && (
        <Button asChild variant="outline" className="px-2.5 text-base">
          <Link href={`/desafios/${slug}/ranking`}>
            <Trophy aria-hidden="true" /> Ranking
          </Link>
        </Button>
      )}
    </div>
  );
}
