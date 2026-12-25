import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { Providers } from "@/components/layout/providers";
import { SiteMetrics } from "@/components/layout/site-metrics";
import { env } from "@/lib/env";
import { THEME_SCRIPT } from "@/lib/utils/theme";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: "800",
  style: "italic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: { default: "Correr e Viver | Desafio Virtual", template: "%s | Correr e Viver" },
  description: "Escolha sua meta, corra, caminhe ou pedale no seu ritmo e receba sua medalha.",
  manifest: "/site.webmanifest",
  icons: {
    icon: { url: "/icons/icon.svg", type: "image/svg+xml", sizes: "any" },
    apple: "/icons/apple-touch-icon.png",
  },
  openGraph: {
    locale: "pt_BR",
    type: "website",
    siteName: "Correr e Viver",
    images: { url: "/og/og-image.png", width: 1200, height: 630, alt: "Correr e Viver, desafio virtual" },
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body className="min-h-dvh">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <Providers isMock={env.USE_MOCK_API}>{children}</Providers>
        {env.VERCEL && <SiteMetrics />}
      </body>
    </html>
  );
}
