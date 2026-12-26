"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { easeIn, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import { serviceDrawings } from "@/components/motion/ServiceDrawings";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Project, Service } from "@/types";

type Item = { service: Service; examples: Project[] };

// Shares of the scroll, in step with ring.css: the ring fills the screen after 100 of 186, rests for 26,
// and then the cards leave while the heading scrolls up.
const settled = 100 / 186;
const leaving = 126 / 186;

function Tile({ item: { service, examples }, index, progress }: { item: Item; index: number; progress: MotionValue<number> }) {
  // Two columns of three: -1 is left or top, 1 is right or bottom.
  const side = index % 2 ? 1 : -1;
  const row = Math.floor(index / 2) - 1;
  // They come in gathered around the heading, open up, and keep drifting outward a little.
  const x = useTransform(progress, [0, settled, 1], [`${side * -26}%`, "0%", `${side * 5}%`]);
  const y = useTransform(progress, [0, settled, 1], [`${row * -40}%`, "0%", `${row * 5}%`]);
  // Then on along the same line until they are off the screen: 48% of its width clears the widest card.
  const translate = useTransform(progress, [leaving, 0.98], ["0cqw 0cqw", `${side * 48}cqw ${row * 34}cqw`], { ease: easeIn });
  // No tilt before the pictures have landed: they travel upright.
  const rotate = useTransform(progress, [0, settled, 1], [0, 0, side * (row || -1) * 1.6]);
  const [main, second] = examples;

  return (
    <motion.div className="tile-place" style={{ x, y, rotate, translate }}>
      <Link className="service-tile" href={`/services#${service.slug}`}>
        <h3>{service.shortTitle}</h3>
        <p>{service.benefit}</p>
        {/* The second project lies behind the first, as on the opening screen. */}
        {second && <span className="tile-shot tile-back" data-fly={second.slug}><Image src={second.image} alt="" fill sizes="(max-width: 1024px) 40vw, 20vw" /></span>}
        {main && <span className="tile-shot" data-fly={main.slug}><Image src={main.image} alt="" fill sizes="(max-width: 1024px) 45vw, 24vw" /></span>}
        {main?.tour.phone && !second && <span className="tile-phone"><Image src={main.tour.phone.src} alt="" fill sizes="80px" /></span>}
        {serviceDrawings[service.slug]}
      </Link>
    </motion.div>
  );
}

/** Everything about one service, opened beside its card. */
function Details({ item: { service, examples } }: { item: Item }) {
  return (
    <div className="service-pop" role="group" aria-label={service.title}>
      <p className="pop-title">{service.title}</p>
      <p>{service.summary}</p>
      <div className="pop-facts">
        <div><h4>What you get</h4><ul>{service.deliverables.map((line) => <li key={line}><Check size={17} aria-hidden="true" />{line}</li>)}</ul></div>
        <div><h4>How it runs</h4><ol>{service.deliverySteps.map((line) => <li key={line}>{line}</li>)}</ol></div>
        <div className="pop-audience"><h4>Who it is for</h4><p>{service.audience}</p></div>
      </div>
      <div className="pop-links">
        <ButtonLink href="/#contact">Discuss this service</ButtonLink>
        {examples.map((project) => <Link className="section-link" key={project.slug} href={`/work/${project.slug}`}>{project.title} <ArrowUpRight size={17} aria-hidden="true" /></Link>)}
      </div>
    </div>
  );
}

/** The heading in the middle of one screen, with every service around it. */
export function ServiceRing({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const [open, setOpen] = useState<number | null>(null);
  const wanted = useRef<number | null>(null);
  const timer = useRef(0);

  // A short wait, so passing over a card opens nothing and crossing the gap to the details does not close them.
  const show = (index: number | null, wait: number) => {
    if (wanted.current === index) return;
    wanted.current = index;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(index), wait);
  };
  // With reduced motion, and on small screens, nothing is pinned and the cards never leave.
  const pinned = () => getComputedStyle(ref.current!.firstElementChild!).position === "sticky";
  const resting = (progress: number) => progress > settled - 0.02 && progress < leaving;

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (wanted.current !== null && !resting(progress) && pinned()) show(null, 0);
  });

  useEffect(() => {
    // "wanted" stays as it is, so closed details stay closed until the pointer comes back to the card.
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      clearTimeout(timer.current);
      setOpen(null);
    };
    document.addEventListener("keydown", close);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("keydown", close);
    };
  }, []);

  // Moves, not enters: a card that scrolls in under a still pointer opens nothing.
  const onPointerMove = (event: PointerEvent, index: number) => {
    if (event.pointerType !== "touch" && wanted.current !== index && (resting(scrollYProgress.get()) || !pinned())) show(index, 120);
  };
  const onFocus = (event: FocusEvent, index: number) => {
    if (!event.target.matches(":focus-visible")) return;
    // Tabbing to a card that has left the screen brings the ring back.
    if (pinned() && !resting(scrollYProgress.get())) window.scrollTo({ top: ref.current!.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
    show(index, 120);
  };

  return (
    <div className="service-ring">
      <div className="ring-stage container">
        <div className="ring-copy">
          <h2 id="services-heading"><span className="accent">Services</span> we provide.</h2>
          <p>Whether you’re starting fresh or building on what you have, we’ll help you create something that works for your business.</p>
          <Link className="section-link" href="/services">See what each one includes <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
      {/* The cards stay on the screen longer than the heading, so they have their own track. */}
      <div className="ring-track" ref={ref}>
        <ul className="ring-tiles container" data-landing>
          {items.map((item, index) => (
            <li
              key={item.service.slug}
              data-open={open === index || undefined}
              onPointerMove={(event) => onPointerMove(event, index)}
              onPointerLeave={() => show(null, 200)}
              onFocus={(event) => onFocus(event, index)}
              onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) show(null, 200); }}
            >
              <Tile item={item} index={index} progress={scrollYProgress} />
              <Details item={item} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
