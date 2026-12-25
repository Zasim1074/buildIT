"use client";

import { Check } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { processSteps } from "@/data/data";

// Keep in step with the pinned block in process.css.
const pinQuery = "(min-height: 600px) and (prefers-reduced-motion: no-preference)";
const last = processSteps.length - 1;
/** The share of the scroll that belongs to the opening, before step one. */
const opening = 0.14;
const stepAt = (progress: number) => progress < opening ? -1 : Math.min(last, Math.floor((progress - opening) / (1 - opening) * processSteps.length));

const shapes = {
  vase: ["M17 5h14c0 5-3 6-3 10 0 5 10 8 10 18 0 7-6 10-14 10S10 40 10 33c0-10 10-13 10-18 0-4-3-5-3-10z", "M17 5h14c0 5-3 6-3 10 0 3 4 5.5 7 9-2.5 3.5-4.5.5-7 2.5s-4.5 1-6.5-.5-4 1-8-2.5c3-3 6.5-5.5 6.5-8.5 0-4-3-5-3-10z"],
  bowl: ["M4 16h40c0 12-7 19-14 22v4H18v-4C11 35 4 28 4 16z", "M4 16h40c0 3-.4 5.5-1.2 8-3 1.5-4.5-1.5-7.5.5s-4 2.5-7 .5-4.5-1.5-7.5.5-5 .5-7-1-4 1-8.5-.5C4.3 21.5 4 19 4 16z"],
  mug: ["M8 10h25v5h3a8 8 0 0 1 0 16h-4.5c-1 5-2.5 8.5-4.5 10H14C10 38 8 30 8 10zm25 9v8h3a4 4 0 0 0 0-8z", "M8 10h25c0 4-.1 7-.4 10-3 1.5-4.5-1-7.5.5s-4.5 1-7-.5-4.5 1-9.7.3C8.1 17 8 14 8 10z"],
};
const Pot = ({ shape }: { shape: keyof typeof shapes }) => <svg className="pot" data-shape={shape} viewBox="0 0 48 48">{shapes[shape].map((path) => <path key={path} fillRule="evenodd" d={path} />)}</svg>;

const classes = [["Wheel throwing", "Sat 10:00", "vase"], ["Glazing", "Sat 14:00", "bowl"], ["Hand building", "Sun 11:00", "mug"]] as const;

// The three problems of the example. Each one is a single element through all six steps:
// something said, something agreed, a drawing, a working part, a tested part.
const parts: { id: string; who: string; said: ReactNode; agreed: string; name: string; tested: string; made: (live: boolean) => ReactNode }[] = [
  {
    id: "timetable", who: "Customer", said: <>I never know <mark>when the classes are</mark>.</>, agreed: "A timetable anyone can see", name: "Timetable", tested: "Easy on a phone",
    made: () => classes.map(([name, time, shape]) => <div key={name}><Pot shape={shape} /><p><b>{name}</b>{time}</p></div>),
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
                <div className="is-made">{made(step === last)}</div>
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
