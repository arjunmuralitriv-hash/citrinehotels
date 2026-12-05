import type { Metadata } from "next";
import { EventsPage, eventMetadata } from "@/components/events/EventsPage";
import { meetings } from "@/data/event-pages";

export const metadata: Metadata = eventMetadata(meetings);

export default function Meetings() {
  return <EventsPage page={meetings} />;
}
