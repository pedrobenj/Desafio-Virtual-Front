import type { IlustracaoDesafio } from "@/enums/ilustracao.enum";
import { ChallengeArt } from "./challenge-art";

interface MedalArtProps {
  ilustracao: IlustracaoDesafio;
  faceClip: string;
}

/** Disco dourado com a cena do desafio. Vive dentro de um SVG 240x246. */
export function MedalArt({ ilustracao, faceClip }: MedalArtProps) {
  return (
    <>
      <circle cx="120" cy="156" r="88" fill="#A35A00" />
      <circle cx="120" cy="153" r="87" fill="#FFC02E" />
      <circle cx="120" cy="155" r="75" fill="#A35A00" />
      <g clipPath={`url(#${faceClip})`}>
        {ilustracao === "noite" ? (
          <>
            <rect x="30" y="66" width="180" height="180" fill="#2B2372" />
            <circle cx="142" cy="128" r="34" fill="#FFC02E" />
            <path d="M36 190V160h18v-16h20v22h14v-34h22v28h16v-14h20v24h14v-18h20v14h24v60H36z" fill="#120E30" />
            <path d="M36 226c40-26 128-26 168 0v20H36z" fill="#FF6A1F" />
            <path d="M116 246l3-34h4l3 34z" fill="#FFF3DC" />
          </>
        ) : (
          <svg x="45" y="81" width="150" height="150">
            <ChallengeArt ilustracao={ilustracao} />
          </svg>
        )}
      </g>
    </>
  );
}
