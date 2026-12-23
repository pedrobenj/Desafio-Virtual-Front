import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { cn } from "@/lib/utils/cn";
import type { Patrocinador } from "@/types/patrocinador.interface";

interface SponsorCardProps {
  patrocinador: Patrocinador;
  order: number;
}

/** Fundo branco para qualquer logo aparecer bem. Sem logo, entra o nome. */
export function SponsorCard({ patrocinador, order }: SponsorCardProps) {
  const { nome, nivel, logoUrl, siteUrl } = patrocinador;
  const isMain = nivel === "principal";
  const classes = cn(
    "rounded-card text-brand flex h-full items-center justify-center bg-white p-4 text-center",
    isMain ? "min-h-32" : "min-h-22",
  );
  const content = logoUrl ? (
    // Logo vem do armazenamento da API: o otimizador do Next não se aplica.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={logoUrl} alt={nome} loading="lazy" className={cn("w-auto max-w-full object-contain", isMain ? "h-20" : "h-12")} />
  ) : (
    <span className={cn("display min-w-0", isMain ? "text-[32px]" : "text-xl")}>{nome}</span>
  );
  return (
    <RevealOnScroll as="li" order={order}>
      {siteUrl ? (
        <a href={siteUrl} target="_blank" rel="sponsored noopener noreferrer" className={cn(classes, "transition-transform duration-200 hover:-translate-y-1 active:scale-[.98]")}>
          {content}
          <span className="sr-only"> (abre o site em outra aba)</span>
        </a>
      ) : (
        <div className={classes}>{content}</div>
      )}
    </RevealOnScroll>
  );
}
