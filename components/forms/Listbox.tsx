"use client";
import { Fragment, useId, useRef, useState } from "react";
import { CheckIcon, ChevronIcon } from "../icons";
import { useHydrated, usePopover, usePopoverState } from "./popover";

export type Option = { value: string; label: string };
export type OptionGroup = { label: string; options: Option[] };
export type Options = (Option | OptionGroup)[];

const isGroup = (o: Option | OptionGroup): o is OptionGroup => "options" in o;
export const flatOptions = (os: Options) => os.flatMap((o) => (isGroup(o) ? o.options : [o]));

type Props = {
  id: string;
  /** The visible label's id: the trigger is named "label, value". */
  labelId: string;
  value: string;
  onChange: (value: string) => void;
  options: Options;
  /** Submitted as a hidden input, so the form posts the same value the native select did. */
  name?: string;
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string;
  onClose?: () => void;
  className?: string;
};

/**
 * The house select (WAI-ARIA listbox): a button with aria-haspopup="listbox" opens a frosted-glass list in the top layer.
 * Arrow keys, Home/End and type-ahead move; Enter or Space chooses; Escape closes; focus returns to the button. Grouped
 * options carry their group label. Before hydration (and with JavaScript off) it is a native <select> with the same name.
 */
export function Listbox({ id, labelId, value, onChange, options, name, placeholder = "Choose", invalid, describedBy, onClose, className = "" }: Props) {
  const hydrated = useHydrated();
  const trigger = useRef<HTMLButtonElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const { open, setOpen, close: hide } = usePopoverState(trigger);
  const [active, setActive] = useState(value);
  const typed = useRef({ text: "", at: 0 });
  const uid = useId();
  const flat = flatOptions(options);
  const selected = flat.find((o) => o.value === value);
  const optId = (v: string) => `${uid}-o-${flat.findIndex((o) => o.value === v)}`;

  const close = (refocus: boolean) => {
    hide(refocus);
    onClose?.();
  };
  usePopover(open, close, trigger, pop);

  if (!hydrated)
    return (
      <select id={id} name={name} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={invalid || undefined} aria-describedby={describedBy} className={`field-input ${className}`}>
        {options.map((o) =>
          isGroup(o) ? (
            <optgroup key={o.label} label={o.label}>
              {o.options.map((x) => (
                <option key={x.value} value={x.value}>
                  {x.label}
                </option>
              ))}
            </optgroup>
          ) : (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ),
        )}
      </select>
    );

  const show = (start = value) => {
    setActive(flat.some((o) => o.value === start) ? start : flat[0]?.value);
    setOpen(true);
    requestAnimationFrame(() => {
      list.current?.focus();
      list.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: "nearest" });
    });
  };
  // a choice is not a dismissal: onClose (the form's blur check) runs only when the list closes without one
  const choose = (v: string) => {
    onChange(v);
    hide(true);
  };
  const move = (v: string | undefined) => {
    if (v === undefined) return;
    setActive(v);
    requestAnimationFrame(() => document.getElementById(optId(v))?.scrollIntoView({ block: "nearest" }));
  };
  const at = (v: string) => flat.findIndex((o) => o.value === v);

  const onListKey = (e: React.KeyboardEvent) => {
    const i = at(active);
    const keys: Record<string, () => void> = {
      ArrowDown: () => move(flat[Math.min(flat.length - 1, i + 1)]?.value),
      ArrowUp: () => move(flat[Math.max(0, i - 1)]?.value),
      Home: () => move(flat[0]?.value),
      End: () => move(flat.at(-1)?.value),
      PageDown: () => move(flat[Math.min(flat.length - 1, i + 8)]?.value),
      PageUp: () => move(flat[Math.max(0, i - 8)]?.value),
      Enter: () => choose(active),
      " ": () => (typed.current.text && e.timeStamp - typed.current.at < 500 ? typeAhead(" ", e.timeStamp) : choose(active)),
    };
    if (keys[e.key]) {
      e.preventDefault();
      keys[e.key]();
    } else if (e.key === "Tab") close(false);
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) typeAhead(e.key, e.timeStamp);
  };
  // Type-ahead: letters typed within half a second build a prefix; one repeated letter cycles through its matches.
  const typeAhead = (k: string, now: number) => {
    const t = typed.current;
    t.text = now - t.at > 500 ? k.toLowerCase() : t.text + k.toLowerCase();
    t.at = now;
    const cycle = t.text.split("").every((c) => c === t.text[0]);
    const from = at(active) + (cycle ? 1 : 0);
    const order = [...flat.slice(from), ...flat.slice(0, from)];
    const hit = order.find((o) => o.label.toLowerCase().startsWith(cycle ? t.text[0] : t.text));
    move(hit?.value);
  };

  const renderOption = (o: Option) => (
    <li
      key={o.value}
      id={optId(o.value)}
      role="option"
      aria-selected={o.value === value}
      data-active={o.value === active}
      className="lb-option"
      onPointerMove={() => active !== o.value && setActive(o.value)}
      onClick={() => choose(o.value)}
    >
      <CheckIcon className="lb-check" />
      <span>{o.label}</span>
    </li>
  );

  return (
    <>
      <button
        ref={trigger}
        type="button"
        id={id}
        className={`lb-trigger ${className}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${uid}-list`}
        aria-labelledby={`${labelId} ${id}`}
        data-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? close(false) : show())}
        onKeyDown={(e) => {
          if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
            e.preventDefault();
            show(e.key === "ArrowUp" && !value ? flat.at(-1)?.value : value);
          }
        }}
      >
        <span className={`lb-value${selected ? "" : " is-placeholder"}`}>{selected?.label ?? placeholder}</span>
        <ChevronIcon className="lb-chevron" />
      </button>
      {name && <input type="hidden" name={name} value={value} />}
      <div ref={pop} popover="manual" className="pop lb-pop" data-lenis-prevent>
        <ul ref={list} id={`${uid}-list`} role="listbox" tabIndex={-1} aria-labelledby={labelId} aria-activedescendant={open && active !== undefined ? optId(active) : undefined} onKeyDown={onListKey}>
          {options.map((o, gi) =>
            isGroup(o) ? (
              <Fragment key={o.label}>
                <li role="presentation">
                  <div className="lb-group" id={`${uid}-g${gi}`} aria-hidden="true">
                    {o.label}
                  </div>
                  <ul role="group" aria-labelledby={`${uid}-g${gi}`}>
                    {o.options.map(renderOption)}
                  </ul>
                </li>
              </Fragment>
            ) : (
              renderOption(o)
            ),
          )}
        </ul>
      </div>
    </>
  );
}
