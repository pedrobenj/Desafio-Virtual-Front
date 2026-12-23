import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Administração", template: "%s | Administração" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return children;
}
