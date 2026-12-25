"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useInView, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import type { Project } from "@/types";

// Keep in step with the pinned block in gallery.css, which sets the section height before hydration.
const pinQuery = "(min-width: 1024px) and (min-height: 640px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => t * t * (3 - 2 * t);

type CardProps = {
  project: Project; index: number; at: MotionValue<number>; pinned: boolean; active: boolean; near: boolean;
  onFocus: (event: FocusEvent<HTMLAnchorElement>) => void;
};

function Card({ project, index, at, pinned, active, near, onFocus }: CardProps) {
  // The next screen wipes up over the last one, while its picture settles into place.
  const clipPath = useTransform(at, (value) => `inset(${(1 - clamp(1 + value - index)) * 100}% 0% 0% 0% round 18px)`);
  const scale = useTransform(at, (value) => 1.18 - 0.18 * clamp(1 + value - index) + 0.05 * clamp(value - index));
  const opacity = useTransform(at, (value) => clamp(1 - Math.abs(value - index) * 2.4));
  const y = useTransform(at, (value) => (index - value) * 48);

  return (
    <li className="gallery-card" data-active={active || undefined}>
      <Link href={`/work/${project.slug}`} onFocus={onFocus}>
        <motion.div className="gallery-media" style={pinned ? { clipPath } : undefined}>
          <motion.div className="gallery-picture" style={pinned ? { scale } : undefined}><ProjectVisual project={project} priority={near} /></motion.div>
        </motion.div>
        <motion.div className="gallery-copy" style={pinned ? { opacity, y } : undefined}>
          <span>{project.type} · {project.status}</span>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <b>Read case study <ArrowUpRight size={16} aria-hidden="true" /></b>
        </motion.div>
      </Link>
    </li>
  );
}

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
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
        <ul className="gallery-track">
          {projects.map((project, index) => (
            <Card key={project.slug} project={project} index={index} at={at} pinned={pinned} active={index === active} near={near} onFocus={bringIntoView(index)} />
          ))}
        </ul>
        <div className="gallery-rail">
          <span className="gallery-progress" aria-hidden="true"><motion.i style={{ scaleX: smooth }} /></span>
          {projects.map((project, index) => (
            <button key={project.slug} type="button" aria-label={`Show ${project.title}`} aria-current={index === active || undefined} onClick={() => show(index)}>{project.title}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
