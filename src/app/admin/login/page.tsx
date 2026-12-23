import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteLogo } from "@/components/layout/site-logo";
import { LoginForm } from "./components/login-form";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage() {
  return (
    <main data-theme="night" className="bg-brand mx-auto flex min-h-dvh flex-col justify-center px-5 py-10">
      <div className="mx-auto flex w-full max-w-sm flex-col gap-6">
        <div className="min-h-[62px]">
          <Suspense>
            <SiteLogo stacked className="text-[32px]" />
          </Suspense>
        </div>
        <h1 className="display text-[40px]">Entrar no painel</h1>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
