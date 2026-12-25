"use client";

import { Check } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { approvals } from "@/data/data";

/** Three points where the work stops. The visitor says yes and sees what that starts. */
export function Approvals() {
  const [given, setGiven] = useState(0);

  return (
    <div className="approvals" style={{ "--given": given } as CSSProperties}>
      <ol>
        {approvals.map(({ title, copy }, index) => {
          const done = index < given;
          return (
            <li key={title} data-state={done ? "done" : index === given ? "next" : undefined}>
              <span className="approval-mark" aria-hidden="true"><Check size={20} /></span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <button type="button" className={`button ${index === given ? "button-primary" : "button-ghost"}`} disabled={index > given} onClick={() => setGiven(done ? index : index + 1)}>
                {done ? "Take it back" : "Yes, go ahead"}<span className="sr-only">: {title}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="approval-status" role="status">{given ? approvals[given - 1].then : "Nothing has started. We wait for you."}</p>
    </div>
  );
}
