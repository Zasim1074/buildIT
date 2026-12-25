"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useInView, useScroll, useSpring, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import type { Project } from "@/types";

// Keep in step with the pinned block in gallery.css, which sets the section height before hydration.
const pinQuery = "(min-width: 1024px) and (min-height: 640px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [travel, setTravel] = useState(0); // px the track must move; 0 = native swipe
  // Load every image shortly before the gallery arrives, so no card is ever blank.
  const near = useInView(sectionRef, { once: true, margin: "150% 0px" });

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const desktop = window.matchMedia(pinQuery);
    const measure = () =>
      setTravel(desktop.matches ? Math.max(0, track.scrollWidth - viewport.clientWidth) : 0);
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    desktop.addEventListener("change", measure);
    measure();
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", measure);
    };
  }, [projects.length]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.3, restDelta: 0.0001 });
  const x = useTransform(smooth, (value) => -value * travel);
  const pinned = travel > 0;

  function bringIntoView(event: FocusEvent<HTMLAnchorElement>) {
    const section = sectionRef.current;
    const card = event.currentTarget.parentElement;
    const first = trackRef.current?.firstElementChild;
    if (!section || !card || !first || !event.currentTarget.matches(":focus-visible")) return;
    // Next frame, so this replaces the browser's own scroll to the focused link.
    requestAnimationFrame(() => {
      if (!pinned) {
        card.scrollIntoView({ behavior: "instant", block: "nearest", inline: "start" });
        return;
      }
      const top = section.getBoundingClientRect().top + window.scrollY;
      const distance = card.getBoundingClientRect().left - first.getBoundingClientRect().left;
      window.scrollTo({ top: top + Math.min(distance, travel), behavior: "instant" });
    });
  }

  return (
    <div
      ref={sectionRef}
      className="gallery"
      data-pinned={pinned}
      style={{ "--cards": projects.length } as CSSProperties}
    >
      <div className="gallery-stage">
        <div className="gallery-head">
          <div>
            <span className="eyebrow">Our projects</span>
            <h2 id="work-heading"><span className="accent">Proof</span> of our work.</h2>
          </div>
          <Link className="section-link" href="/work">View all work <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div ref={viewportRef} className="gallery-viewport">
          <motion.ul ref={trackRef} className="gallery-track" style={pinned ? { x } : undefined}>
            {projects.map((project) => (
              <li key={project.slug} className="gallery-card">
                <Link href={`/work/${project.slug}`} onFocus={bringIntoView}>
                  <div className="gallery-media"><ProjectVisual project={project} priority={near} /></div>
                  <div className="gallery-copy">
                    <span>{project.type} · {project.status}</span>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <b>Read case study <ArrowUpRight size={16} aria-hidden="true" /></b>
                  </div>
                </Link>
              </li>
            ))}
          </motion.ul>
        </div>
        <div className="gallery-progress" aria-hidden="true"><motion.i style={{ scaleX: pinned ? smooth : 1 }} /></div>
      </div>
    </div>
  );
}
