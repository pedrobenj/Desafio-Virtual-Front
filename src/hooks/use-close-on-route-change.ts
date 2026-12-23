"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function useCloseOnRouteChange(close: () => void) {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const latestClose = useRef(close);
  useEffect(() => {
    latestClose.current = close;
  }, [close]);
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    latestClose.current();
  }, [pathname]);
}
