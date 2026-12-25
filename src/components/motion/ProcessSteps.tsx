"use client";

import { Check } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { processSteps } from "@/data/data";

// Keep in step with the pinned block in process.css.
const pinQuery = "(min-height: 600px) and (prefers-reduced-motion: no-preference)";
const last = processSteps.length - 1;
const stepAt = (progress: number) => Math.min(last, Math.floor(progress * processSteps.length));

const classes = [["Wheel throwing", "Sat 10:00"], ["Glazing", "Sat 14:00"], ["Hand building", "Sun 11:00"]];

// The three problems of the example. Each one is a single element through all six steps:
// something said, something agreed, a drawing, a working part, a tested part.
const parts: { id: string; who: string; said: ReactNode; agreed: string; name: string; tested: string; made: (live: boolean) => ReactNode }[] = [
  {
    id: "timetable", who: "Customer", said: <>I never know <mark>when the classes are</mark>.</>, agreed: "A timetable anyone can see", name: "Timetable", tested: "Easy on a phone",
    made: () => classes.map(([name, time]) => <p key={name}><b>{name}</b>{time}</p>),
  },
  {
    id: "booking", who: "Owner", said: <>Bookings come by phone and <mark>some get lost</mark>.</>, agreed: "Book a place without calling", name: "Booking", tested: "Works with a keyboard",
    made: () => <><p><b>Wheel throwing</b>Sat 10:00</p><em>Book a place</em></>,
  },
  {
    id: "coming", who: "Teacher", said: <>Nobody can tell me <mark>who is coming</mark>.</>, agreed: "One list of who is coming", name: "Who is coming", tested: "Stops when full",
    made: (live) => <><p><b>{live ? 5 : 4} of 6 places</b>Sat 10:00</p><span>{[0, 1, 2, 3, 4, 5].map((place) => <i key={place} data-taken={place < (live ? 5 : 4) || undefined} />)}</span></>,
  },
];

/** The six steps beside one example that goes through them, from complaint to working page. */
export function ProcessSteps() {
  const ref = useRef<HTMLDivElement>(null);
  // Finished is the resting state: it is what shows without JavaScript and with reduced motion.
  const [current, setCurrent] = useState(last);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const fill = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.3, restDelta: 0.001 });

  useLayoutEffect(() => {
    const pin = window.matchMedia(pinQuery);
    const update = () => setCurrent(pin.matches ? stepAt(scrollYProgress.get()) : last);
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
    window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY + (box.offsetHeight - window.innerHeight) * (index + 0.5) / processSteps.length, behavior });
  };

  return (
    <div ref={ref} className="process-steps" data-step={current} style={{ "--at": current } as CSSProperties}>
      <div className="process-panel">
        <div className="process-list">
          <motion.span className="process-line" aria-hidden="true" style={{ "--fill": fill } as CSSProperties} />
          <ol>
            {processSteps.map(([title, copy, need], index) => (
              <li key={title} data-current={index === current || undefined}>
                <h2><button type="button" aria-current={index === current ? "step" : undefined} onClick={() => show(index, "smooth")} onFocus={(event) => event.currentTarget.matches(":focus-visible") && show(index, "instant")}>{title}</button></h2>
                <div className="process-copy"><div><p>{copy}</p><p><span>From you:</span> {need}</p></div></div>
              </li>
            ))}
          </ol>
        </div>
        <figure>
          <div className="process-stage" aria-hidden="true">
            <div className="process-window">
              <div className="process-bar"><i /><i /><i /><span>Your site</span><b>Live</b></div>
              <strong>What we agreed</strong>
              <strong>Pottery classes</strong>
              <small>Later: paying online</small>
            </div>
            {parts.map(({ id, who, said, agreed, name, tested, made }) => (
              <div key={id} className="process-part" data-part={id}>
                <p className="is-said"><b>{who}</b><span>{said}</span></p>
                <p className="is-agreed"><Check />{agreed}</p>
                <p className="is-drawn">{name}</p>
                <div className="is-made">{made(current === last)}</div>
                <p className="is-tested"><Check />{tested}</p>
              </div>
            ))}
            <p className="process-toast"><Check />New booking, Saturday 10:00</p>
          </div>
          <figcaption>An example: class bookings for a pottery studio.</figcaption>
        </figure>
      </div>
    </div>
  );
}
