import type { Metadata } from "next";
import { Suspense } from "react";
import { BackLink } from "@/components/layout/back-link";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { SiteLogo } from "@/components/layout/site-logo";
import { Reveal } from "@/components/motion/reveal";
import { LoginForm } from "./components/login-form";
import { LoginHero } from "./components/login-hero";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage() {
  return (
    <main className="bg-tint grid min-h-dvh grid-rows-[auto_1fr] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:grid-rows-1">
      <LoginHero
        logo={
          <Suspense>
            <SiteLogo className="h-[74px] lg:h-20 xl:h-24" />
          </Suspense>
        }
      />
      <section className="bg-surface relative flex flex-col rounded-t-[32px] px-5 pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8 lg:justify-center lg:rounded-none lg:rounded-l-[40px] lg:py-12">
        <Reveal className="mx-auto flex w-full max-w-md flex-col gap-6">
          <div>
            <h1 className="display text-[40px] leading-none lg:text-5xl">Entrar no painel</h1>
            <p className="text-muted mt-2 text-[17px]">Acesso só para quem organiza os desafios.</p>
          </div>
          <Suspense>
            <LoginForm />
          </Suspense>
          <div className="flex items-center justify-between">
            <BackLink href="/">Voltar ao site</BackLink>
            <ThemeToggle variant="full" />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
