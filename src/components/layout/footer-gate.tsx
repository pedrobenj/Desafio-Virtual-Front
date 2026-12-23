"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface FooterGateProps {
  children: ReactNode;
}

/** Na inscrição o rodapé some: um toque errado perderia o que foi digitado. */
export function FooterGate({ children }: FooterGateProps) {
  return usePathname().endsWith("/inscricao") ? null : children;
}
