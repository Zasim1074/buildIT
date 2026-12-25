"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

// The share of the screen the block climbs while its two sides come in.
const travel = 0.7;

/** The contact text comes in from the left and the form from the right as they scroll up, and they leave the same way. */
export function FromBothSides({ text, form }: { text: ReactNode; form: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY, scrollYProgress } = useScroll({ target: ref, offset: ["start end", `start ${1 - travel}`] });
  // On a tall screen the page can end before the block gets that high, so it arrives with the end of the page at the latest.
  const arrived = useTransform(() => {
    const top = scrollY.get();
    const progress = scrollYProgress.get();
    if (progress === 0 || progress === 1) return progress;
    const whole = window.innerHeight * travel;
    const left = Math.max(0, document.documentElement.scrollHeight - window.innerHeight - top - 1);
    return (progress * whole) / Math.min(whole, progress * whole + left);
  });
  const fromLeft = useTransform(arrived, [0, 1], ["-125%", "0%"]);
  const fromRight = useTransform(arrived, [0, 1], ["125%", "0%"]);

  // data-reveal lets globals.css show both without JavaScript or with reduced motion.
  return (
    <div className="container contact-grid" ref={ref}>
      <motion.div className="contact-intro" data-reveal style={{ x: fromLeft }}>{text}</motion.div>
      <motion.div data-reveal style={{ x: fromRight }}>{form}</motion.div>
    </div>
  );
}
