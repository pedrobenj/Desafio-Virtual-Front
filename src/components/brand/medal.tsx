import { useId } from "react";
import type { IlustracaoDesafio } from "@/enums/ilustracao.enum";
import { MedalArt } from "./medal-art";

interface MedalProps {
  ilustracao: IlustracaoDesafio;
  label?: string;
  className?: string;
}

export function Medal({ ilustracao, label = "Medalha do desafio", className }: MedalProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 240 246" className={className} role="img" aria-label={label}>
      <defs>
        <clipPath id={id}>
          <circle cx="120" cy="156" r="71" />
        </clipPath>
      </defs>
      <path d="M70 0h42l22 80-32 6z" fill="#2FB8FF" />
      <path d="M170 0h-42l-22 80 32 6z" fill="#1576B8" />
      <MedalArt ilustracao={ilustracao} faceClip={id} />
    </svg>
  );
}
