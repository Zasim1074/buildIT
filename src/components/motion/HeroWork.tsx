"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Project } from "@/types";

/** Three real products under one light. They drift apart a little as the page scrolls. */
export function HeroWork({ front, back, phone }: { front: Project; back: Project; phone: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const far = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const near = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const nearest = useTransform(scrollYProgress, [0, 1], [0, -130]);

  return (
    <div ref={ref} className="hero-work">
      <motion.div data-reveal className="hero-screen hero-back" style={{ y: far }}><Image src={back.image} alt={back.imageAlt} fill sizes="(max-width: 1024px) 70vw, 40vw" loading="eager" /></motion.div>
      <motion.div data-reveal className="hero-screen hero-front" style={{ y: near }}><Image src={front.image} alt={front.imageAlt} fill sizes="(max-width: 1024px) 85vw, 46vw" priority /></motion.div>
      {phone.tour.phone && <motion.div data-reveal className="hero-screen hero-phone" style={{ y: nearest }}><Image src={phone.tour.phone.src} alt={phone.tour.phone.alt} fill sizes="200px" loading="eager" /></motion.div>}
    </div>
  );
}
