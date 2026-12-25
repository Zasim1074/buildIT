"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useInView, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import { fade } from "@/components/motion/tokens";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import type { Project } from "@/types";

// Keep in step with the pinned block in gallery.css, which sets the section height before hydration.
export const pinQuery = "(min-width: 1024px) and (min-height: 640px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => t * t * (3 - 2 * t);

type CardProps = {
  project: Project; index: number; count: number; at: MotionValue<number>; pinned: boolean; active: boolean; near: boolean;
  onFocus: (event: FocusEvent<HTMLAnchorElement>) => void;
};

function Card({ project, index, count, at, pinned, active, near, onFocus }: CardProps) {
  // Depth in the deck: 0 is in front, 1 and 2 peek out behind, below 0 is lifting away. A card that has left rejoins at the back.
  const depth = useTransform(at, (value) => index - value <= -1 ? index - value + count : index - value);
  const media = {
    y: useTransform(depth, (value) => value < 0 ? `${value * 150}%` : `${Math.min(2, value) * -4.6}%`),
    scale: useTransform(depth, (value) => 1 - clamp(value / 2) * 0.12),
    filter: useTransform(depth, (value) => fade(1 + clamp(value / 2) * 0.6)),
    opacity: useTransform(depth, (value) => clamp(3 - value)),
  };
  const zIndex = useTransform(depth, (value) => count - Math.ceil(value));
  const opacity = useTransform(at, (value) => clamp(1 - Math.abs(value - index) * 2.4));
  const y = useTransform(at, (value) => (index - value) * 48);
  const phoneY = useTransform(at, (value) => (index - value) * 160);
  const phone = project.tour.phone;

  return (
    <motion.li className="gallery-card" data-active={active || undefined} style={pinned ? { zIndex } : undefined}>
      <Link href={`/work/${project.slug}`} onFocus={onFocus}>
        <div className="gallery-picture" data-landing>
          <motion.div className="gallery-media" data-fly={project.slug} style={pinned ? media : undefined}><ProjectVisual project={project} priority={near} /></motion.div>
          {phone && (
            <motion.div className="gallery-phone" style={pinned ? { opacity, y: phoneY } : undefined}>
              {/* The phone from the opening lands on the first project. */}
              <div className="hero-screen hero-phone" data-fly={index === 0 ? "phone" : undefined}><Image src={phone.src} alt="" fill sizes="200px" loading={near ? "eager" : "lazy"} /></div>
            </motion.div>
          )}
        </div>
        <motion.div className="gallery-copy" style={pinned ? { opacity, y } : undefined}>
          <span>{project.type} · {project.status}</span>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          {/* Hidden for now; the card itself still opens the case study.
          <b>Read case study <ArrowUpRight size={16} aria-hidden="true" /></b> */}
        </motion.div>
      </Link>
    </motion.li>
  );
}

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);
  const last = projects.length - 1;
  // Load every image shortly before the gallery arrives, so no screen is ever blank.
  const near = useInView(ref, { once: true, margin: "150% 0px" });

  useLayoutEffect(() => {
    const desktop = window.matchMedia(pinQuery);
    const update = () => setPinned(desktop.matches);
    update();
    desktop.addEventListener("change", update);
    return () => desktop.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.3, restDelta: 0.0001 });
  // Each project holds still for half of its scroll, then the next one takes over.
  const at = useTransform(smooth, (value) => {
    const position = clamp(value) * last;
    const whole = Math.min(last, Math.floor(position + 0.0005));
    return whole + ease(clamp((position - whole - 0.25) / 0.5));
  });
  useMotionValueEvent(at, "change", (value) => setActive(Math.round(value)));

  const { scrollXProgress: swiped } = useScroll({ container: track });
  const share = useTransform(swiped, (value) => (value * last + 1) / projects.length);
  const [end, setEnd] = useState<"first" | "last" | null>("first");
  useMotionValueEvent(swiped, "change", (value) => setEnd(value < 0.01 ? "first" : value > 0.99 ? "last" : null));
  // One card further, and the track snaps to it.
  const step = (direction: number) => track.current?.scrollBy({ left: direction * track.current.children[0].clientWidth });

  const show = (index: number) => {
    const section = ref.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (section.offsetHeight - window.innerHeight) * index / Math.max(1, last), behavior: "instant" });
  };

  const bringIntoView = (index: number) => (event: FocusEvent<HTMLAnchorElement>) => {
    const link = event.currentTarget;
    if (!link.matches(":focus-visible")) return;
    // Next frame, so this replaces the browser's own scroll to the focused link.
    requestAnimationFrame(() => pinned ? show(index) : link.parentElement?.scrollIntoView({ behavior: "instant", block: "nearest", inline: "start" }));
  };

  return (
    <div ref={ref} className="gallery" data-pinned={pinned} style={{ "--cards": projects.length } as CSSProperties}>
      <div className="gallery-stage">
        <div className="gallery-head">
          <h2 id="work-heading"><span className="accent">Proof</span> of our work.</h2>
          <Link className="section-link" href="/work">View all work <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <ul className="gallery-track" ref={track}>
          {projects.map((project, index) => (
            <Card key={project.slug} project={project} index={index} count={projects.length} at={at} pinned={pinned} active={index === active} near={near} onFocus={bringIntoView(index)} />
          ))}
        </ul>
        <div className="gallery-rail" aria-hidden="true"><motion.i style={{ scaleX: pinned ? smooth : share }} /></div>
        {/* aria-disabled, not disabled: at the last project the button keeps its focus, and a press does nothing. */}
        <div className="gallery-arrows">
          <button type="button" aria-label="Previous project" aria-disabled={end === "first"} onClick={() => step(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
          <button type="button" aria-label="Next project" aria-disabled={end === "last"} onClick={() => step(1)}><ArrowRight size={20} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  );
}
