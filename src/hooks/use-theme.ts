"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_THEME, getTheme, setTheme, subscribeToTheme } from "@/lib/utils/theme";

export function useTheme() {
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, () => DEFAULT_THEME);
  const next = theme === "dark" ? "light" : "dark";
  return { theme, toggle: () => setTheme(next) };
}
