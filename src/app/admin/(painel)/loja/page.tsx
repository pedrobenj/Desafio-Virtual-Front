import type { Metadata } from "next";
import { LojaAdminView } from "./components/loja-admin-view";

export const metadata: Metadata = { title: "Loja" };

export default function LojaAdminPage() {
  return <LojaAdminView />;
}
