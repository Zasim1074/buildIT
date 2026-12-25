"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type ServicePickerProps = { options: string[]; none: string; invalid: { "aria-invalid"?: boolean; "aria-describedby"?: string }; children?: ReactNode };

/** A dropdown with checkboxes, because browsers draw <select multiple> as an open list. */
export function ServicePicker({ options, none, invalid, children }: ServicePickerProps) {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState<string[]>([]);
  // "Not sure yet" and real services rule each other out.
  const change = (option: string, checked: boolean) => setChosen(
    !checked ? chosen.filter((item) => item !== option) : option === none ? [none] : [...chosen.filter((item) => item !== none), option],
  );
  const field = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    list.current?.scrollIntoView({ block: "nearest" });
    const outside = (event: PointerEvent) => { if (!field.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  return (
    <div className="service-picker">
      <span id="service-label">What do you need?</span>
      <div
        className="service-field"
        ref={field}
        onBlur={(event) => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
        onKeyDown={(event) => { if (event.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); } }}
      >
        <button ref={toggle} type="button" name="service" className="service-toggle" aria-expanded={open} aria-controls="service-options" aria-labelledby="service-label service-chosen" onClick={() => setOpen(!open)} {...invalid}>
          <span id="service-chosen">{chosen.length > 1 ? `${chosen.length} chosen` : chosen[0] ?? "Choose one or more"}</span>
        </button>
        <div ref={list} id="service-options" className="service-options" role="group" aria-labelledby="service-label" hidden={!open}>
          {[...options, none].map((option) => (
            <label key={option}>
              <input type="checkbox" name="services" value={option} checked={chosen.includes(option)} onChange={(event) => change(option, event.target.checked)} />
              {option}
            </label>
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}
