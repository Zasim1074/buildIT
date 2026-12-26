"use client";

import Image from "next/image";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import type { Picture, Project } from "@/types";

function Screen({ picture, progress, className, sizes }: { picture: Picture; progress: MotionValue<number>; className: string; sizes: string }) {
  // From the top of the page to its end: 100% is the picture, 100cqh is the frame.
  const transform = useTransform(progress, (value) => `translateY(calc(${-value * 100}% + ${value * 100}cqh))`);
  return (
    <div className={className}>
      <motion.div className="tour-page" style={{ transform }}>
        <Image src={picture.src} alt={picture.alt} width={picture.width} height={picture.height} sizes={sizes} loading="eager" />
      </motion.div>
    </div>
  );
}

/** The real product, scrolling inside a computer and a phone as the reader scrolls. */
export function ProjectTour({ tour }: { tour: Project["tour"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.3, restDelta: 0.0001 });
  // A single screen has nothing to scroll, so it is not pinned.
  const still = tour.desktop.height / tour.desktop.width < 0.7;

  return (
    <div ref={ref} className="tour" data-still={still || undefined} data-phone={tour.phone ? "" : undefined}>
      <div className="tour-stage container">
        <Screen picture={tour.desktop} progress={progress} className="tour-desktop" sizes="(max-width: 1320px) 90vw, 1120px" />
        {tour.phone && <Screen picture={tour.phone} progress={progress} className="tour-phone" sizes="320px" />}
      </div>
    </div>
  );
}
