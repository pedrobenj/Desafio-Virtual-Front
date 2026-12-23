import { ArrowRight, LockKeyhole } from "lucide-react";
import Link from "next/link";

/** Entrada do admin pelo site. */
export function OrganizerCard() {
  return (
    <Link
      href="/admin"
      prefetch={false}
      rel="nofollow"
      aria-label="Área do organizador"
      className="group bg-brand rounded-card relative flex items-center gap-4 overflow-hidden p-4 text-white transition-transform active:scale-[.98]"
    >
      <span aria-hidden="true" className="absolute inset-y-0 -right-6 flex -skew-x-[18deg] gap-2 opacity-25">
        <span className="bg-sky w-5" />
        <span className="bg-highlight w-5" />
        <span className="bg-cta w-5" />
      </span>
      <span aria-hidden="true" className="bg-highlight text-brand-dark relative grid size-13 flex-none place-items-center rounded-full">
        <LockKeyhole className="size-6" />
      </span>
      <span className="relative min-w-0 flex-1">
        <strong className="display block text-2xl leading-tight">Área do organizador</strong>
        <span className="text-lilac text-[15px]">Desafios, inscrições e vendas</span>
      </span>
      <ArrowRight className="relative size-6 flex-none transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
    </Link>
  );
}
