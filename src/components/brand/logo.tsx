import { cn } from "@/lib/utils/cn";
import type { Organizador } from "@/types/organizador.interface";

interface LogoProps {
  organizador: Organizador;
  stacked?: boolean;
  className?: string;
}

/** Provisório, em texto, até chegar o arquivo do logo. A marca vem da configuração do organizador. */
export function Logo({ organizador, stacked = false, className }: LogoProps) {
  const [first = "", ...rest] = organizador.nome.split(" ");
  return (
    <span className={cn("display text-sky block text-[21px] leading-[.9]", className)}>
      <span className="uppercase">
        {first}
        {stacked ? <br /> : " "}
        <span className="text-white">{rest.join(" ")}</span>
      </span>
      <br />
      <span className="text-cta-soft text-[.76em]">{organizador.assinatura}</span>
    </span>
  );
}
