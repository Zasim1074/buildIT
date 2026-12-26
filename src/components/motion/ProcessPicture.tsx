"use client";

import { inView } from "motion/react";
import { useEffect, useRef } from "react";
import { processSteps } from "@/data/data";
import { ProcessExample } from "./ProcessExample";

const last = processSteps.length - 1;

/** The example at one step. It waits as the step before and changes once it is in view, so each picture
    visibly grows out of the previous one. Without JavaScript or with reduced motion it simply shows its step. */
export function ProcessPicture({ step }: { step: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const picture = ref.current;
    if (!picture || !step || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    picture.dataset.step = String(step - 1);
    const stop = inView(picture, () => { picture.dataset.step = String(step); }, { amount: 0.6 });
    return () => { stop(); picture.dataset.step = String(step); };
  }, [step]);

  return <div ref={ref} className="process-picture" data-step={step}><ProcessExample live={step === last} /></div>;
}
