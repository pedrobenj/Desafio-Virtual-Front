import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import type { Organizador } from "@/types/organizador.interface";

/** Versões para fundo escuro. As outras (fundo claro, uma cor) estão em `public/brand`. */
const FILES = {
  horizontal: { src: "/brand/logo-on-dark.svg", width: 278, height: 120, className: "h-16" },
  inline: { src: "/brand/logo-inline-on-dark.svg", width: 251, height: 48, className: "h-10" },
  symbol: { src: "/brand/symbol-on-dark.svg", width: 91, height: 96, className: "h-11" },
} as const;

interface LogoProps {
  organizador: Organizador;
  variant?: keyof typeof FILES;
  className?: string;
}

/** O nome vem da configuração do organizador; os arquivos ainda são os do primeiro. */
export function Logo({ organizador, variant = "horizontal", className }: LogoProps) {
  const file = FILES[variant];
  return (
    <Image
      src={file.src}
      alt={organizador.nome}
      width={file.width}
      height={file.height}
      loading="eager"
      className={cn("block w-auto", file.className, className)}
    />
  );
}
