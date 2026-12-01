"use client";
import { openEnquiry } from "@/lib/enquiry";

/** Opens the enquiry sheet with a property (and optionally a room) chosen. Without JavaScript it is a link to the full form (or `href`). */
/** `plan` marks an in-page "Plan your stay", so the header and phone bar hide theirs while it is on screen (SiteHeader). */
export function EnquireLink({ property, room, plan, className, children, href = "#plan-your-stay" }: { property: string; room?: string; plan?: boolean; className?: string; children: React.ReactNode; href?: string }) {
  return (
    <a
      href={href}
      className={className}
      data-plan={plan || undefined}
      onClick={(e) => {
        e.preventDefault();
        openEnquiry(room ? { property, notes: `Room: ${room}` } : { property });
      }}
    >
      {children}
    </a>
  );
}
