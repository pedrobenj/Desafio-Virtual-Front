import type { ReactNode } from "react";
import { AdminHeader } from "@/components/layout/admin-header";
import { AdminNav } from "@/components/layout/admin-nav";
import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { SiteLogo } from "@/components/layout/site-logo";
import { requireAdminSession } from "@/server/api/session/admin-session";

interface AdminGateProps {
  children: ReactNode;
}

export async function AdminGate({ children }: AdminGateProps) {
  const admin = await requireAdminSession();
  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[260px_minmax(0,1fr)]">
      <a href="#conteudo" className="bg-highlight text-brand-dark sr-only z-50 rounded-xl p-3 font-bold focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
        Pular para o conteúdo
      </a>
      <AdminSidebar admin={admin} logo={<SiteLogo className="text-[24px]" />} />
      <div className="min-w-0">
        <AdminHeader logo={<SiteLogo stacked className="text-right text-[15px]" />} />
        <main id="conteudo" className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pt-4 pb-32 md:px-8 md:pt-6 lg:pb-12">
          {children}
        </main>
      </div>
      <AdminNav />
    </div>
  );
}
