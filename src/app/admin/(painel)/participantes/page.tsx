import type { Metadata } from "next";
import { ParticipantesView } from "./components/participantes-view";

export const metadata: Metadata = { title: "Participantes" };

export default function ParticipantesPage() {
  return <ParticipantesView />;
}
