import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import type { Organizador } from "@/types/organizador.interface";

/** Cada versão tem um arquivo para fundo escuro e outro para fundo claro. */
const FILES = {
  horizontal: { file: "logo", width: 278, height: 120, className: "h-16" },
  inline: { file: "logo-inline", width: 251, height: 48, className: "h-10" },
  symbol: { file: "symbol", width: 91, height: 96, className: "h-11" },
} as const;

interface LogoProps {
  organizador: Organizador;
  variant?: keyof typeof FILES;
  className?: string;
}

/** O nome vem da configuração do organizador; os arquivos ainda são os do primeiro. */
export function Logo({ organizador, variant = "horizontal", className }: LogoProps) {
  const { file, width, height, className: size } = FILES[variant];
  const shared = { width, height };
  const classes = cn("w-auto", size, className);
  // O tema só é conhecido no navegador: o CSS mostra uma das duas, e a escondida não é lida nem ocupa espaço.
  return (
    <>
      <Image {...shared} alt={organizador.nome} src={`/brand/${file}-on-dark.svg`} loading="eager" className={cn("block light:hidden", classes)} />
      <Image {...shared} alt={organizador.nome} src={`/brand/${file}-on-light.svg`} loading="lazy" className={cn("hidden light:block", classes)} />
    </>
  );
}
