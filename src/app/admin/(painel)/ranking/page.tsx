import type { Metadata } from "next";
import { RankingAdminView } from "./components/ranking-admin-view";

export const metadata: Metadata = { title: "Ranking" };

export default function RankingAdminPage() {
  return <RankingAdminView />;
}
