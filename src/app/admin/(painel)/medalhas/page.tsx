import type { Metadata } from "next";
import { MedalhasView } from "./components/medalhas-view";

export const metadata: Metadata = { title: "Medalhas" };

export default function MedalhasPage() {
  return <MedalhasView />;
}
