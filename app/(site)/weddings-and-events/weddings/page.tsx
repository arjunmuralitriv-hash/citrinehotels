import type { Metadata } from "next";
import { EventsPage, eventMetadata } from "@/components/events/EventsPage";
import { weddings } from "@/data/event-pages";

export const metadata: Metadata = eventMetadata(weddings);

export default function Weddings() {
  return <EventsPage page={weddings} />;
}
