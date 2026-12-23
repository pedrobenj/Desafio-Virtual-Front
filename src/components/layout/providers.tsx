"use client";

import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "motion/react";
import { useState, type ReactNode } from "react";
import { Toaster } from "sonner";
import { MockModeContext } from "@/hooks/use-mock-mode";
import { ActionError } from "@/lib/utils/unwrap";

/** Sessão do admin vencida no meio do uso: volta para o login. O participante trata na própria tela. */
function handleExpiredSession(error: Error) {
  const isExpired = error instanceof ActionError && error.code === "SESSAO_EXPIRADA";
  if (isExpired && window.location.pathname.startsWith("/admin")) {
    // Recarrega de propósito: apaga da memória os dados do admin.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/admin/login");
  }
}

function createQueryClient() {
  return new QueryClient({
    queryCache: new QueryCache({ onError: handleExpiredSession }),
    mutationCache: new MutationCache({ onError: handleExpiredSession }),
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        retry: (count, error) =>
          count < 1 && !(error instanceof ActionError && error.status >= 400 && error.status < 500),
      },
    },
  });
}

interface ProvidersProps {
  children: ReactNode;
  isMock: boolean;
}

export function Providers({ children, isMock }: ProvidersProps) {
  const [client] = useState(createQueryClient);
  return (
    <QueryClientProvider client={client}>
      <MotionConfig reducedMotion="user">
        <MockModeContext value={isMock}>{children}</MockModeContext>
      </MotionConfig>
      <Toaster
        position="top-center"
        duration={5000}
        toastOptions={{
          className: "!font-sans !text-base !rounded-2xl !text-brand-dark !bg-white !border-0",
          actionButtonStyle: { minHeight: 44, padding: "0 14px", fontSize: 15, borderRadius: 12 },
        }}
      />
    </QueryClientProvider>
  );
}
