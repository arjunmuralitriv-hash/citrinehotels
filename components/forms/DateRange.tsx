"use client";
import { useRef, useState } from "react";
import { addMonths, isPast, isYmd, longDay, monthGrid, monthLabel, monthStart, moveFocus, nights, nightsLabel, pick, rangeLabel, rangeState, weekdays, weekdaysLong, type Range, type Ymd } from "@/lib/dates";
import { CalendarIcon, ChevronIcon } from "../icons";
import { useHydrated, useIsPhone, usePopover, usePopoverState } from "./popover";

type Props = {
  id: string;
  labelId: string;
  value: Range;
  onChange: (r: Range) => void;
  /** Today, in the guest's time zone: earlier days are disabled. */
  min: Ymd;
  /** An event may be a single day; a stay needs a check-out. */
  single?: boolean;
  /** Hidden inputs for the two values, so the form posts what the native date inputs did. */
  names?: [string, string];
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string;
  onClose?: () => void;
  /** The native inputs, shown before hydration and with JavaScript off. */
  fallback: React.ReactNode;
  className?: string;
};

const PHONE_MONTHS = 12;

/**
 * The house date range picker. One trigger ("Mon 1 Dec – Tue 2 Dec") opens a calendar: two months side by side on desktop,
 * a scrolling bottom sheet of months on phones. Each month is a grid; arrow keys move by day and week, PageUp/PageDown by
 * month (Shift for a year), Home/End to the week's ends, Enter chooses, Escape closes. Past days are disabled.
 */
export function DateRange({ id, labelId, value, onChange, min, single = false, names, placeholder = "Add dates", invalid, describedBy, onClose, fallback, className = "" }: Props) {
  const hydrated = useHydrated();
  const phone = useIsPhone();
  const trigger = useRef<HTMLButtonElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const { open, setOpen, close: hide } = usePopoverState(trigger);
  const [focus, setFocus] = useState<Ymd>(value.from || min);
  const [viewState, setView] = useState<Ymd>(value.from || min);
  const close = (refocus: boolean) => {
    hide(refocus);
    onClose?.();
  };
  usePopover(open, close, trigger, pop);
  if (!hydrated) return <>{fallback}</>;

  const minMonth = monthStart(min);
  // "today" arrives with hydration, so the first state may be empty: fall back to this month
  const view = isYmd(viewState) ? monthStart(viewState) : minMonth;
  const months = phone ? Array.from({ length: PHONE_MONTHS }, (_, i) => addMonths(minMonth, i)) : [view, addMonths(view, 1)];
  const focusDay = (d: Ymd) => requestAnimationFrame(() => pop.current?.querySelector<HTMLElement>(`[data-day="${d}"]`)?.focus({ preventScroll: phone ? false : true }));
  const show = () => {
    const start = value.from && value.from >= min ? value.from : min;
    setFocus(start);
    setView(monthStart(start));
    setOpen(true);
    focusDay(start);
  };
  const goTo = (d: Ymd) => {
    if (d < minMonth || d >= addMonths(minMonth, phone ? PHONE_MONTHS : 24)) return;
    setFocus(d);
    if (!phone && d < view) setView(monthStart(d));
    if (!phone && d >= addMonths(view, 2)) setView(addMonths(monthStart(d), -1));
    focusDay(d);
  };
  const choose = (d: Ymd) => {
    if (isPast(d, min)) return;
    onChange(pick(value, d, single));
    setFocus(d);
  };

  const n = value.from && value.to ? nights(value.from, value.to) : 0;
  const summary = single
    ? value.from
      ? value.to
        ? `${n + 1} days`
        : "One day. Choose a last day for more."
      : "Choose the date, or the first day."
    : value.from
      ? value.to
        ? nightsLabel(n)
        : "Choose check-out"
      : "Choose check-in";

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
        onClick={() => (open ? close(false) : show())}
      >
        <CalendarIcon className="dp-icon" />
        <span className={`lb-value${value.from ? "" : " is-placeholder"}`}>{rangeLabel(value) || placeholder}</span>
        {!single && n > 0 && <span className="dp-nights"><span className="sr-only">, </span>{nightsLabel(n)}</span>}
      </button>
      {names && (
        <>
          <input type="hidden" name={names[0]} value={value.from} />
          <input type="hidden" name={names[1]} value={value.to} />
        </>
      )}
      <div ref={pop} popover="manual" className="pop dp-pop" data-lenis-prevent role="dialog" aria-modal="false" aria-labelledby={labelId}>
        {phone && <div className="dp-grab" aria-hidden="true" />}
        <div className="dp-head">
          {!phone && (
            <button type="button" className="icon-btn icon-btn-plain dp-prev" aria-label="Previous month" disabled={view <= minMonth} onClick={() => setView(addMonths(view, -1))}>
              <ChevronIcon />
            </button>
          )}
          <p className="dp-summary" aria-live="polite">
            {summary}
          </p>
          {!phone && (
            <button type="button" className="icon-btn icon-btn-plain dp-next" aria-label="Next month" onClick={() => setView(addMonths(view, 1))}>
              <ChevronIcon />
            </button>
          )}
        </div>
        <div
          className="dp-months"
          onKeyDown={(e) => {
            const to = moveFocus(focus, e.key, e.shiftKey);
            if (!to) return;
            e.preventDefault();
            goTo(to);
          }}
        >
          {/* drawn only while open: a closed phone calendar would otherwise build 12 months of days as the page starts */}
          {open && months.map((m) => (
            <div key={m} className="dp-month">
              <h3 className="dp-month-name" id={`${id}-${m}`}>
                {monthLabel(m)}
              </h3>
              <table role="grid" aria-labelledby={`${id}-${m}`} className="dp-grid">
                <thead>
                  <tr>
                    {weekdays.map((w, i) => (
                      <th key={w} scope="col" abbr={weekdaysLong[i]}>
                        {w.slice(0, 2)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {monthGrid(m).map((week, wi) => (
                    <tr key={wi}>
                      {week.map((d, di) => {
                        if (!d) return <td key={di} role="gridcell" />;
                        const state = rangeState(d, value);
                        const past = isPast(d, min);
                        return (
                          <td key={d} role="gridcell" aria-selected={state ? true : undefined} data-state={state}>
                            <button
                              type="button"
                              data-day={d}
                              className="dp-day"
                              tabIndex={d === focus ? 0 : -1}
                              aria-disabled={past || undefined}
                              aria-current={d === min ? "date" : undefined}
                              aria-label={`${longDay(d)}${d === min ? ", today" : ""}${state === "start" || (state === "single" && !single) ? (single ? ", first day" : ", check-in") : state === "end" ? (single ? ", last day" : ", check-out") : ""}`}
                              onClick={() => choose(d)}
                              onFocus={() => d !== focus && setFocus(d)}
                            >
                              {Number(d.slice(8))}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
        <div className="dp-foot">
          <button type="button" className="dp-clear" onClick={() => onChange({ from: "", to: "" })} disabled={!value.from}>
            Clear
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => close(true)}>
            Done
          </button>
        </div>
      </div>
    </>
  );
}
