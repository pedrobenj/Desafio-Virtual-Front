import { Package, Shirt } from "lucide-react";
import { ILUSTRACAO_DESAFIO, type IlustracaoDesafio, type IlustracaoProduto } from "@/enums/ilustracao.enum";
import { cn } from "@/lib/utils/cn";
import { ChallengeArt } from "./challenge-art";

const isChallenge = (value: string): value is IlustracaoDesafio =>
  (ILUSTRACAO_DESAFIO as readonly string[]).includes(value);

const BACKGROUND: Record<IlustracaoProduto, string> = {
  camisa: "bg-[#ffe9dc]",
  garrafa: "bg-[#ddf1ff]",
  viseira: "bg-[#eceaf7]",
  caixa: "bg-[#fff0cc]",
};

interface ProductArtProps {
  ilustracao: IlustracaoDesafio | IlustracaoProduto;
  className?: string;
}

/** Medalha aparece como disco; produto, como ícone em um quadro. */
export function ProductArt({ ilustracao, className }: ProductArtProps) {
  if (isChallenge(ilustracao)) {
    return (
      <span className={cn("border-highlight block size-[92px] flex-none overflow-hidden rounded-full border-[6px]", className)}>
        <ChallengeArt ilustracao={ilustracao} className="block h-full w-full" />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn("text-brand grid size-[92px] flex-none place-items-center rounded-2xl", BACKGROUND[ilustracao], className)}
    >
      {ilustracao === "camisa" && <Shirt className="size-1/2" strokeWidth={1.6} />}
      {ilustracao === "caixa" && <Package className="size-1/2" strokeWidth={1.6} />}
      {ilustracao === "garrafa" && (
        <svg viewBox="0 0 24 24" className="size-1/2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M10 2h4v3h-4zM9 5h6l1 4v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9zM8 12h8" />
        </svg>
      )}
      {ilustracao === "viseira" && (
        <svg viewBox="0 0 24 24" className="size-1/2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M4 13a8 7 0 0 1 16 0M4 13c5-2 11-2 16 0 1.500 1 2 2.500 2 4-6-3-14-3-20 0 0-1.500.500-3 2-4z" />
        </svg>
      )}
    </span>
  );
}
