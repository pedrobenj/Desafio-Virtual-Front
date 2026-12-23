"use client";

import { createContext, use } from "react";

/** Verdadeiro com `USE_MOCK_API`: mostra dicas de teste e nunca abre conversa com número real. */
export const MockModeContext = createContext(false);

export function useMockMode(): boolean {
  return use(MockModeContext);
}
