"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import type { Project } from "@/types";

export function ProjectStack({ projects }: { projects: Project[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = frame.current;
    const windowElement = viewport.current;
    if (!track || !windowElement) return;

    gsap.registerPlugin(ScrollTrigger);
    const slides = Array.from(track.querySelectorAll(".project-slide"));
    const media = gsap.matchMedia(windowElement);

    media.add("(min-width: 1000px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)", () => {
      if (slides.length < 2) return;

      windowElement.dataset.horizontal = "";
      const motion = gsap.to(track, {
        x: () => windowElement.clientWidth - track.scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: windowElement,
          start: "top 118px",
          end: () => `+=${Math.round(window.innerHeight * 0.65 * (slides.length - 1))}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      function keepKeyboardFocusInView(event: FocusEvent) {
        if (!(event.target instanceof HTMLElement) || !event.target.matches(":focus-visible")) return;
        const slide = event.target.closest(".project-slide");
        const trigger = motion.scrollTrigger;
        if (!slide || !trigger) return;

        const index = slides.indexOf(slide);
        if (index < 0) return;
        const progress = index / (slides.length - 1);
        window.scrollTo({
          top: Math.round(trigger.start + (trigger.end - trigger.start) * progress),
          behavior: "instant",
        });
      }

      track.addEventListener("focusin", keepKeyboardFocusInView);
      return () => {
        track.removeEventListener("focusin", keepKeyboardFocusInView);
        delete windowElement.dataset.horizontal;
      };
    });

    media.add("(prefers-reduced-motion: no-preference) and ((max-width: 999px) or (max-height: 679px))", () => {
      slides.forEach((slide, index) => {
        const image = slide.querySelector(".project-screenshot");
        if (!image) return;

        gsap.from(image, {
          xPercent: index % 2 ? 2 : -2,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: slide,
            start: "clamp(top 96%)",
            end: "clamp(top 58%)",
            scrub: true,
          },
        });
      });
    });

    return () => media.revert();
  }, [projects]);

  return (
    <>
      <div className="work-intro">
        <span className="eyebrow">Our projects</span>
        <h2 id="work-heading"><span>Proof</span> of our work.</h2>
      </div>
      <div className="home-projects">
        <div ref={viewport} className="project-stack">
          <div ref={frame} className="project-stack-frame">
            {projects.map((project, index) => (
              <article key={project.slug} className="project-slide">
                <div className="project-stack-copy">
                  <span className="project-category">{project.type} · {project.status}</span>
                  <h3>{project.title.split(" ").map((word, i) => (
                    <span key={i} className={i % 2 === 0 ? "project-title-red" : "project-title-white"}>
                      {i > 0 ? " " : ""}{word}
                    </span>
                  ))}</h3>
                  <p className="project-summary">{project.summary}</p>
                  <p className="project-summary-mobile">{project.mobileSummary}</p>
                  <div className="chips">
                    {project.features.slice(0, 3).map(feature => <span key={feature}>{feature}</span>)}
                  </div>
                  <p className="project-stack-challenge">{project.challenge}</p>
                  <Link className="project-stack-link" href={`/work/${project.slug}`}>
                    Read more <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
                <div className="project-feature">
                  <Link href={`/work/${project.slug}`} aria-label={`View ${project.title} case study`}>
                    <ProjectVisual project={project} priority={index === 0} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
