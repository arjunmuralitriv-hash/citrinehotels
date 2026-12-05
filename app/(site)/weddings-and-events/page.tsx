import type { Metadata } from "next";
import { EventsPage, eventMetadata } from "@/components/events/EventsPage";
import { hub } from "@/data/event-pages";

export const metadata: Metadata = eventMetadata(hub);

export default function WeddingsAndEvents() {
  return <EventsPage page={hub} hub />;
}
