"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { analyticsUrl } from "@/lib/utils/analytics-url";

function maskUrl<T extends { url: string }>(event: T): T | null {
  const url = analyticsUrl(event.url);
  return url ? { ...event, url } : null;
}

/** Visitas e velocidade, medidas pela Vercel. */
export function SiteMetrics() {
  return (
    <>
      <Analytics beforeSend={maskUrl} />
      <SpeedInsights beforeSend={maskUrl} />
    </>
  );
}
