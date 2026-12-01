"use client";
import { useRef } from "react";
import { MinusIcon, PlusIcon, UsersIcon } from "../icons";
import { useHydrated, usePopover, usePopoverState } from "./popover";

const MAX = 20; // lib/enquiry-validation.ts: 20 guests at most

export const guestsLabel = (adults: number, children: number) =>
  [`${adults} ${adults === 1 ? "adult" : "adults"}`, children ? `${children} ${children === 1 ? "child" : "children"}` : ""].filter(Boolean).join(" · ");

type Props = {
  id: string;
  labelId: string;
  adults: string;
  kids: string;
  onChange: (v: { adults: string; children: string }) => void;
  names?: [string, string];
  invalid?: boolean;
  describedBy?: string;
  onClose?: () => void;
  fallback: React.ReactNode;
  className?: string;
};

/** Guests: a trigger ("2 adults · 1 child") opening steppers for adults and children. Native selects before hydration. */
export function Guests({ id, labelId, adults, kids, onChange, names, invalid, describedBy, onClose, fallback, className = "" }: Props) {
  const hydrated = useHydrated();
  const trigger = useRef<HTMLButtonElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const { open, setOpen, close: hide } = usePopoverState(trigger);
  const close = (refocus: boolean) => {
    hide(refocus);
    onClose?.();
  };
  usePopover(open, close, trigger, pop);
  if (!hydrated) return <>{fallback}</>;

  const a = Number(adults) || 1, c = Number(kids) || 0;
  const set = (na: number, nc: number) => onChange({ adults: String(na), children: String(nc) });
  const row = (label: string, note: string | null, n: number, lo: number, add: () => void, sub: () => void, one: string) => (
    <div className="gp-row">
      <div className="grid gap-0.5">
        <span id={`${id}-${one}`} className="font-ui text-ui text-fg-primary">
          {label}
        </span>
        {note && <span className="text-body-sm text-fg-muted">{note}</span>}
      </div>
      <div className="gp-step" role="group" aria-labelledby={`${id}-${one}`}>
        <button type="button" className="gp-btn" aria-label={`One ${one} fewer`} disabled={n <= lo} onClick={sub}>
          <MinusIcon />
        </button>
        <output className="gp-count" aria-live="polite" aria-label={`${n} ${label.toLowerCase()}`}>
          {n}
        </output>
        <button type="button" className="gp-btn" aria-label={`One ${one} more`} disabled={a + c >= MAX} onClick={add}>
          <PlusIcon />
        </button>
      </div>
    </div>
  );

  return (
    <>
      <button
        ref={trigger}
        type="button"
        id={id}
        className={`dp-trigger ${className}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={`${labelId} ${id}`}
        data-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => {
          if (open) return close(false);
          setOpen(true);
          requestAnimationFrame(() => pop.current?.querySelector<HTMLElement>(".gp-btn:not(:disabled)")?.focus());
        }}
      >
        <UsersIcon className="dp-icon" />
        <span className="lb-value">{guestsLabel(a, c)}</span>
      </button>
      {names && (
        <>
          <input type="hidden" name={names[0]} value={adults} />
          <input type="hidden" name={names[1]} value={kids} />
        </>
      )}
      <div ref={pop} popover="manual" className="pop gp-pop" data-lenis-prevent role="dialog" aria-modal="false" aria-labelledby={labelId}>
        {row("Adults", null, a, 1, () => set(a + 1, c), () => set(a - 1, c), "adult")}
        {row("Children", "Tell us their ages in the notes.", c, 0, () => set(a, c + 1), () => set(a, c - 1), "child")}
        <div className="dp-foot">
          <span className="text-body-sm text-fg-muted">Up to {MAX} guests</span>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => close(true)}>
            Done
          </button>
        </div>
      </div>
    </>
  );
}
