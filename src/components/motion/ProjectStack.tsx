"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import type { Project } from "@/types";

function ProjectSlide({ project, index, count, progress, reduced }: { project: Project; index: number; count: number; progress: MotionValue<number>; reduced: boolean | null }) {
  const start = (index - 1) / (count - 1);
  const end = index / (count - 1);
  const y = useTransform(progress, [start, end], ["100%", "0%"]);
  const visibility = useTransform(progress, value => value <= start ? "hidden" : "visible");
  const textVisibility = useTransform(progress, value => value >= Math.max(0, end) && (index === count - 1 || value < (index + 1) / (count - 1)) ? "visible" : "hidden");

  return <motion.article className="project-slide" style={!reduced && index > 0 ? { y, visibility } : undefined}>
    <motion.div className="project-stack-copy" style={reduced ? undefined : { visibility: textVisibility }}><span className="project-category">{project.type} · {project.status}</span><h3>{project.title.split(" ").map((word, i) => <span key={i} className={i % 2 === 0 ? "project-title-red" : "project-title-white"}>{i > 0 ? " " : ""}{word}</span>)}</h3><p className="project-summary">{project.summary}</p><p className="project-summary-mobile">{project.mobileSummary}</p><div className="chips">{project.features.slice(0, 3).map(feature => <span key={feature}>{feature}</span>)}</div><p className="project-stack-challenge">{project.challenge}</p><Link className="project-stack-link" href={`/work/${project.slug}`}>Read more <ArrowUpRight size={16} aria-hidden="true" /></Link></motion.div>
    <div className="project-feature"><Link href={`/work/${project.slug}`} aria-label={`View ${project.title} case study`}><ProjectVisual project={project} priority={index === 0}/></Link></div>
  </motion.article>;
}

export function ProjectStack({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [mobileTop, setMobileTop] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start ${mobileTop ?? 120}px`, "end end"],
  });

  useLayoutEffect(() => {
    const stack = stackRef.current;
    if (!stack || reduced) return;

    const mobile = window.matchMedia("(max-width: 680px)");
    const updateTop = () => {
      const viewport = document.documentElement.clientHeight;
      setMobileTop(mobile.matches ? Math.max(96, viewport - stack.offsetHeight - 16) : null);
    };

    const observer = new ResizeObserver(updateTop);
    observer.observe(stack);
    window.addEventListener("resize", updateTop);
    updateTop();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateTop);
    };
  }, [reduced]);

  const trackHeight = mobileTop === null
    ? `${100 + (projects.length - 1) * 80}vh`
    : `${70 + (projects.length - 1) * 28}svh`;

  const heading = (
    <div className="work-intro">
      <span className="eyebrow">Our projects</span>
      <h2><span>Proof</span> of our work.</h2>
    </div>
  );

  return <>
    <div className="work-intro-desktop">{heading}</div>
    <div ref={ref} className={`home-projects${reduced ? " projects-reduced" : ""}`} style={reduced ? undefined : { height: trackHeight }}>
      <div ref={stackRef} className="project-stack" style={!reduced && mobileTop !== null ? { top: mobileTop } : undefined}>
        <div className="work-intro-mobile">{heading}</div>
        <div className="project-stack-frame">
          {projects.map((project, index) => <ProjectSlide key={project.slug} project={project} index={index} count={projects.length} progress={scrollYProgress} reduced={reduced} />)}
        </div>
      </div>
    </div>
  </>;
}
