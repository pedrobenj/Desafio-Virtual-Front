import { Flag, Medal as MedalIcon, Users } from "lucide-react";
import type { ReactNode } from "react";
import { HangingMedal } from "@/components/motion/hanging-medal";

const HIGHLIGHTS = [
  { icon: Users, label: "Inscrições" },
  { icon: Flag, label: "Km e ranking" },
  { icon: MedalIcon, label: "Medalhas" },
];

interface LoginHeroProps {
  logo: ReactNode;
}

export function LoginHero({ logo }: LoginHeroProps) {
  return (
    <section className="relative min-h-56 overflow-hidden text-white lg:min-h-0">
      <div aria-hidden="true" className="absolute inset-y-0 -right-10 flex -skew-x-[18deg] gap-3 opacity-20 lg:right-10 lg:gap-6">
        <span className="bg-sky w-8 lg:w-20" />
        <span className="bg-highlight w-8 lg:w-20" />
        <span className="bg-cta w-8 lg:w-20" />
      </div>
      <div aria-hidden="true" className="absolute top-0 -right-3 w-36 sm:right-5 sm:w-40 lg:right-10 lg:w-72 xl:right-[14%]">
        <HangingMedal />
      </div>
      <div className="relative flex h-full flex-col justify-between gap-8 px-5 pt-8 pb-7 sm:px-8 lg:p-14">
        <div className="min-h-[74px]">{logo}</div>
        <div className="hidden max-w-lg flex-col gap-6 lg:flex">
          <p className="display text-6xl leading-[.95] text-balance">Cada chegada começa aqui.</p>
          <ul className="flex flex-wrap gap-2.5">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label} className="bg-brand-dark flex items-center gap-2 rounded-full px-4 py-2.5 font-semibold">
                <Icon className="text-highlight size-[18px]" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
