import type { Metadata } from "next";
import { NotificacoesView } from "./components/notificacoes-view";

export const metadata: Metadata = { title: "Notificações" };

export default function NotificacoesPage() {
  return <NotificacoesView />;
}
