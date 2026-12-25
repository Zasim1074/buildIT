"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { processSteps } from "@/data/data";
import { ProcessExample } from "./ProcessExample";

// Keep in step with the pinned block in process.css.
const pinQuery = "(min-height: 600px) and (prefers-reduced-motion: no-preference)";
const last = processSteps.length - 1;
/** The share of the scroll that belongs to the opening, before step one. */
const opening = 0.14;
const stepAt = (progress: number) => progress < opening ? -1 : Math.min(last, Math.floor((progress - opening) / (1 - opening) * processSteps.length));

/** The opening of the page and the six steps, beside one example. The example starts finished,
    comes apart into the complaints behind it, and is built again step by step. */
export function ProcessSteps({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  // -1 is the opening. It shows the finished example, as do no JavaScript and reduced motion.
  const [current, setCurrent] = useState(-1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const fill = useSpring(useTransform(scrollYProgress, [opening, 1], [0, 1]), { stiffness: 220, damping: 40, mass: 0.3, restDelta: 0.001 });
  const step = current < 0 ? last : current;

  useLayoutEffect(() => {
    const pin = window.matchMedia(pinQuery);
    const update = () => setCurrent(pin.matches ? stepAt(scrollYProgress.get()) : -1);
    update();
    pin.addEventListener("change", update);
    return () => pin.removeEventListener("change", update);
  }, [scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (window.matchMedia(pinQuery).matches) setCurrent(stepAt(progress));
  });

  const show = (index: number, behavior: ScrollBehavior) => {
    const box = ref.current;
    if (!box) return;
    if (!window.matchMedia(pinQuery).matches) return setCurrent(index);
    const progress = opening + (1 - opening) * (index + 0.5) / processSteps.length;
    window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY + (box.offsetHeight - window.innerHeight) * progress, behavior });
  };

  return (
    <div ref={ref} className="process-steps" data-step={step} data-opening={current < 0 || undefined} style={{ "--at": step } as CSSProperties}>
      <div className="process-panel">
        <motion.div className="process-intro" style={{ "--p": scrollYProgress } as CSSProperties}>{children}</motion.div>
        <div className="process-list">
          <motion.span className="process-line" aria-hidden="true" style={{ "--fill": fill } as CSSProperties} />
          <ol>
            {processSteps.map(({ title, copy, need, get }, index) => (
              <li key={title} data-current={index === current || undefined}>
                <h2><button type="button" aria-current={index === current ? "step" : undefined} onClick={() => show(index, "smooth")} onFocus={(event) => event.currentTarget.matches(":focus-visible") && show(index, "instant")}>{title}</button></h2>
                <div className="process-copy"><div>
                  <p>{copy}</p>
                  <dl><div><dt>From you</dt><dd>{need}</dd></div><div><dt>You get</dt><dd>{get}</dd></div></dl>
                </div></div>
              </li>
            ))}
          </ol>
        </div>
        <figure>
          <ProcessExample live={step === last} />
          <figcaption>An example: class bookings for a pottery studio.</figcaption>
        </figure>
      </div>
    </div>
  );
}
