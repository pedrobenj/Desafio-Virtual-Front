import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { Providers } from "@/components/layout/providers";
import { env } from "@/lib/env";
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
  title: { default: "Desafio Virtual", template: "%s | Desafio Virtual" },
  description: "Escolha sua meta, corra, caminhe ou pedale no seu ritmo e receba sua medalha.",
  openGraph: { locale: "pt_BR", type: "website", siteName: "Desafio Virtual" },
};

export const viewport: Viewport = { themeColor: "#171433", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body className="min-h-dvh">
        <Providers isMock={env.USE_MOCK_API}>{children}</Providers>
      </body>
    </html>
  );
}
