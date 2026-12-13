"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

export function ProjectMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 0.42, 1], [8, 0, -5]);
  const scale = useTransform(scrollYProgress, [0, 0.42, 1], [0.96, 1, 0.97]);
  const y = useTransform(scrollYProgress, [0, 0.42, 1], [24, 0, -16]);

  return <div ref={ref} className="project-motion"><motion.div className="project-motion-inner" style={reduceMotion ? undefined : { rotateX, scale, y }}>{children}</motion.div></div>;
}
