import { Flag } from "lucide-react";
import { RunnerIcon } from "@/components/brand/runner-icon";

/** Decorativa: o corredor cruza a pista uma vez e a bandeira de chegada salta. */
export function RaceStrip() {
  return (
    <div aria-hidden="true" className="relative h-12 overflow-hidden rounded-full">
      <span className="bg-night-deep absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 rounded-full" />
      <span className="animate-race absolute inset-y-0 right-10 left-0 flex items-center">
        <span className="bg-cta h-4 w-full rounded-full" />
        <span className="text-brand-dark absolute right-0 grid size-11 place-items-center rounded-full bg-white">
          <RunnerIcon className="animate-stride size-7" />
        </span>
      </span>
      <span className="animate-finish bg-highlight text-brand-dark absolute top-1.5 right-0 grid size-9 place-items-center rounded-full">
        <Flag className="size-5" />
      </span>
    </div>
  );
}
