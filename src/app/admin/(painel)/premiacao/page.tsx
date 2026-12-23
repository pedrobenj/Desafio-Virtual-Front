import type { Metadata } from "next";
import { PremiacaoView } from "./components/premiacao-view";

export const metadata: Metadata = { title: "Premiação final" };

export default function PremiacaoPage() {
  return <PremiacaoView />;
}
