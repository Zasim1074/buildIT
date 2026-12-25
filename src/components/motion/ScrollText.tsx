"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

function Word({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  // Never below half strength, so the sentence passes contrast before it lights up.
  const opacity = useTransform(progress, range, [0.5, 1]);
  return <motion.span data-reveal style={{ opacity }}>{children}{" "}</motion.span>;
}

/** A sentence that lights up word by word as it is read. */
export function ScrollText({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = children.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => <Word key={index} progress={scrollYProgress} range={[index / words.length, (index + 1) / words.length]}>{word}</Word>)}
    </p>
  );
}
