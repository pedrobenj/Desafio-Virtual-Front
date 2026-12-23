import type { IlustracaoDesafio } from "@/enums/ilustracao.enum";

/** Cenas em 350x150, usadas na capa e na face da medalha. */
const SCENES: Record<IlustracaoDesafio, React.ReactNode> = {
  noite: (
    <>
      <rect width="350" height="150" fill="#2B2372" />
      <circle cx="262" cy="56" r="38" fill="#FFC02E" />
      <path d="M0 150V96h34V74h30v30h26V54h36v40h28V72h34v34h30V82h40v26h34V90h58v60z" fill="#120E30" />
    </>
  ),
  cores: (
    <>
      <rect width="350" height="150" fill="#FF7FB5" />
      <circle cx="70" cy="150" r="78" fill="#FFD1E4" />
      <circle cx="185" cy="164" r="92" fill="#8ED8FF" />
      <circle cx="300" cy="150" r="74" fill="#B8F0A0" />
      <path d="M0 34h120M210 22h140M160 52h90" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  floresta: (
    <>
      <rect width="350" height="150" fill="#0B5A34" />
      <circle cx="250" cy="40" r="26" fill="#C9FFDD" />
      <path d="M0 150l70-96 58 78 46-60 62 78z" fill="#12804A" />
      <path d="M150 150l84-70 116 70z" fill="#1FB169" />
    </>
  ),
  raio: (
    <>
      <rect width="350" height="150" fill="#C9211A" />
      <path d="M0 40h190M40 78h220M0 116h150" stroke="#FFC02E" strokeWidth="12" strokeLinecap="round" />
      <path d="M230 150l60-150h60v150z" fill="#8F120D" />
    </>
  ),
  serra: (
    <>
      <rect width="350" height="150" fill="#1D3FA6" />
      <path d="M0 150L120 30l70 74 50-46 110 92z" fill="#C9211A" />
      <circle cx="286" cy="42" r="24" fill="#FFC02E" />
    </>
  ),
};

interface ChallengeArtProps {
  ilustracao: IlustracaoDesafio;
  className?: string;
}

export function ChallengeArt({ ilustracao, className }: ChallengeArtProps) {
  return (
    <svg viewBox="0 0 350 150" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      {SCENES[ilustracao]}
    </svg>
  );
}
