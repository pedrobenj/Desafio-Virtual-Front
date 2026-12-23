import Link from "next/link";
import { ProductArt } from "@/components/brand/product-art";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatMoney, formatPeriod } from "@/lib/utils/format";
import type { ComboPublico } from "@/types/combo-publico.interface";

interface ComboCardProps {
  combo: ComboPublico;
  order: number;
}

export function ComboCard({ combo, order }: ComboCardProps) {
  return (
    <RevealOnScroll as="li" order={order} className="bg-surface rounded-card flex flex-col gap-4 p-[18px]">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="display text-[28px] leading-none">{combo.nome}</h3>
        {combo.economiaCentavos > 0 && <Badge tone="success">Economize {formatMoney(combo.economiaCentavos)}</Badge>}
      </div>
      <ul className="flex flex-1 flex-col gap-1">
        {combo.desafios.map((desafio) => (
          <li key={desafio.id}>
            <Link href={`/desafios/${desafio.slug}`} className="flex min-h-14 items-center gap-3">
              <ProductArt ilustracao={desafio.capa.ilustracao} className="size-12 border-3" />
              <span className="min-w-0">
                <strong className="block leading-tight">{desafio.nome}</strong>
                <span className="text-muted text-[15px]">{formatPeriod(desafio.inicio, desafio.fim)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p>
        <strong className="display text-[38px] leading-none">{formatMoney(combo.precoCentavos)}</strong>
        <span className="text-muted block">Separados custam {formatMoney(combo.precoSeparadoCentavos)}.</span>
      </p>
      <Button asChild block>
        <Link href={`/combos/${combo.id}/inscricao`} aria-label={`Quero este combo: ${combo.nome}`}>
          Quero este combo
        </Link>
      </Button>
    </RevealOnScroll>
  );
}
