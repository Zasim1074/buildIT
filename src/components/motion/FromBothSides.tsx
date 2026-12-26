"use client";

import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { useRef, type ReactNode } from "react";

// The share of the screen the block climbs while its two sides come in.
const travel = 0.7;

/** The contact text comes in from the left, line by line, and the form from the right as they scroll up. They leave the same way. */
export function FromBothSides({ text, form }: { text: ReactNode; form: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY, scrollYProgress } = useScroll({ target: ref, offset: ["start end", `start ${1 - travel}`] });
  // It arrives sooner in two cases: a tall screen, where the page can end before the block gets that high,
  // and a short one, where a link to #contact stops with the block 160px below the top.
  const arrived = useTransform(() => {
    const top = scrollY.get();
    const progress = scrollYProgress.get();
    if (progress === 0 || progress === 1) return progress;
    const whole = window.innerHeight * travel;
    const left = Math.max(0, document.documentElement.scrollHeight - window.innerHeight - top - 1);
    return (progress * whole) / Math.min(whole, window.innerHeight - 170, progress * whole + left);
  });
  const fromRight = useTransform(arrived, [0, 1], ["125%", "0%"]);

  // contact.css places each line of the text by --arrived. data-reveal lets globals.css show the form without JavaScript or with reduced motion.
  return (
    <div className="container contact-grid" ref={ref}>
      <motion.div className="contact-intro" style={{ "--arrived": arrived } as MotionStyle}>{text}</motion.div>
      <motion.div data-reveal style={{ x: fromRight }}>{form}</motion.div>
    </div>
  );
}
