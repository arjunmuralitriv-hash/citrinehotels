"use client";
import { chooseVenue } from "@/lib/enquiry";

/** "Send your brief": goes to the event form with the venue set to "Suggest one for me" (copy, calls to action). */
export function BriefLink({ href, className, plan, children }: { href: string; className?: string; plan?: boolean; children: React.ReactNode }) {
  return (
    <a href={href} className={className} data-plan={plan || undefined} onClick={() => chooseVenue("suggest")}>
      {children}
    </a>
  );
}
