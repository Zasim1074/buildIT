"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { processSteps } from "@/data/data";

export function ProcessSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.3, restDelta: 0.001 });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setCurrent(Math.min(processSteps.length - 1, Math.floor(progress * processSteps.length)));
  });

  return (
    <div ref={ref} className="process-steps" data-tracking={current !== null || undefined}>
      <span className="process-line" aria-hidden="true"><motion.i style={{ scaleY: fill }} /></span>
      <ol>
        {processSteps.map(([title, copy], index) => (
          <li key={title} data-current={index === current || undefined}>
            <span>0{index + 1}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
