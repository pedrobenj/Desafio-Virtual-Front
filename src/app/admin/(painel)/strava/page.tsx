import type { Metadata } from "next";
import { StravaView } from "./components/strava-view";

export const metadata: Metadata = { title: "Strava" };

export default function StravaPage() {
  return <StravaView />;
}
