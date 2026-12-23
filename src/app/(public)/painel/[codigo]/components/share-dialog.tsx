"use client";

import { Share2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { MedalProgress } from "@/components/motion/medal-progress";
import { Button } from "@/components/ui/button";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { formatKmValue, formatPercent } from "@/lib/utils/format";
import { createShareImage, shareOrDownload } from "@/lib/utils/share-image";
import type { PainelDetalhe } from "@/types/painel.interface";

interface ShareDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  painel: PainelDetalhe;
}

export function ShareDialog({ open, onOpenChange, painel }: ShareDialogProps) {
  const card = useRef<HTMLDivElement>(null);
  const [isBusy, setIsBusy] = useState(false);
  const { progresso, desafio } = painel;
  const km = formatKmValue(progresso.distanciaMetros, 1);
  const detalhe = `${formatPercent(Math.floor(progresso.percentual))} do ${desafio.nome}`;

  const share = async () => {
    const svg = card.current?.querySelector("svg");
    if (!svg) return;
    setIsBusy(true);
    try {
      const copy = svg.cloneNode(true) as SVGElement;
      copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      copy.setAttribute("width", "780");
      copy.setAttribute("height", "800");
      const file = await createShareImage({
        organizador: "DESAFIO\nVIRTUAL",
        nome: painel.participanteNome,
        km,
        detalhe,
        medalSvg: new XMLSerializer().serializeToString(copy),
      });
      const result = await shareOrDownload(file);
      if (result === "downloaded") toast.success("Imagem salva no aparelho.");
      if (result !== "cancelled") onOpenChange(false);
    } catch {
      toast.error("Não deu para gerar a imagem. Tente de novo.");
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange} title="Compartilhar">
      <div ref={card} className="bg-cta text-brand-dark relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-[26px] p-[22px]">
        <MedalProgress percent={progresso.percentual} ilustracao={desafio.capa.ilustracao} className="absolute top-0 -right-16 w-[260px]" />
        <strong className="display relative text-2xl leading-[.95]">
          DESAFIO
          <br />
          VIRTUAL
        </strong>
        <div className="relative">
          <span className="text-[17px] font-semibold">{painel.participanteNome}</span>
          <br />
          <strong className="display text-[84px] leading-[.9]">{km}</strong>
          <strong className="display text-[32px]"> km</strong>
          <p className="text-lg font-semibold">{detalhe}</p>
        </div>
      </div>
      <Button block variant="highlight" isLoading={isBusy} onClick={() => void share()}>
        <Share2 aria-hidden="true" /> {isBusy ? "Gerando..." : "Compartilhar imagem"}
      </Button>
    </ResponsiveDialog>
  );
}
