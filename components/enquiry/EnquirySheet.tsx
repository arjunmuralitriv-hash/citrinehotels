"use client";
import { useEffect, useRef, useState } from "react";
import { onOpenEnquiry, type EnquiryPrefill } from "@/lib/enquiry";
import { getLenis } from "@/lib/motion";
import { CloseIcon } from "../icons";
import { EnquiryForm } from "./EnquiryForm";

/** "Plan your stay": a native modal <dialog>, so the focus trap, Esc and inertness come from the platform. */
export function EnquirySheet({ whatsapp = true }: { whatsapp?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [prefill, setPrefill] = useState<EnquiryPrefill | null>(null);

  useEffect(
    () =>
      onOpenEnquiry((p) => {
        setPrefill(p);
        getLenis()?.stop(); // the only place Lenis stops while open (hero-concepts.md house rules)
        dialog.current?.showModal();
      }),
    [],
  );

  return (
    <dialog
      ref={dialog}
      className="sheet"
      aria-labelledby="enquiry-title"
      onClose={() => getLenis()?.start()}
      data-lenis-prevent
    >
      <div className="grid gap-6 p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="grid gap-2">
            <h2 id="enquiry-title" className="font-heading text-h4 text-fg-primary">
              Plan your stay
            </h2>
            <p className="text-body-sm text-fg-secondary">Tell us where and when, and how to reach you.</p>
          </div>
          <form method="dialog">
            <button className="icon-btn icon-btn-plain" aria-label="Close">
              <CloseIcon />
            </button>
          </form>
        </div>
        {prefill && <EnquiryForm prefill={prefill} whatsapp={whatsapp} />}
      </div>
    </dialog>
  );
}
