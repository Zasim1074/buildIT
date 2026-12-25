"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { serviceDrawings } from "@/components/motion/ServiceDrawings";
import type { Project, Service } from "@/types";

type Item = { service: Service; examples: Project[] };

// The share of the scroll after which the ring fills the screen: one screen of 1.5. Keep in step with ring.css.
const settled = 1 / 1.5;

function Tile({ item: { service, examples }, index, progress }: { item: Item; index: number; progress: MotionValue<number> }) {
  // Two columns of three: -1 is left or top, 1 is right or bottom.
  const side = index % 2 ? 1 : -1;
  const row = Math.floor(index / 2) - 1;
  // They come in gathered around the heading, open up, and keep drifting outward a little.
  const x = useTransform(progress, [0, settled, 1], [`${side * -26}%`, "0%", `${side * 5}%`]);
  const y = useTransform(progress, [0, settled, 1], [`${row * -40}%`, "0%", `${row * 5}%`]);
  // No tilt before the pictures have landed: they travel upright.
  const rotate = useTransform(progress, [0, settled, 1], [0, 0, side * (row || -1) * 1.6]);
  const [main, second] = examples;

  return (
    <motion.li style={{ x, y, rotate }}>
      <Link className="service-tile" href={`/services#${service.slug}`}>
        <h3>{service.shortTitle}</h3>
        <p>{service.benefit}</p>
        {/* The second project lies behind the first, as on the opening screen. */}
        {second && <span className="tile-shot tile-back" data-fly={second.slug}><Image src={second.image} alt="" fill sizes="(max-width: 1024px) 40vw, 20vw" /></span>}
        {main && <span className="tile-shot" data-fly={main.slug}><Image src={main.image} alt="" fill sizes="(max-width: 1024px) 45vw, 24vw" /></span>}
        {main?.tour.phone && !second && <span className="tile-phone"><Image src={main.tour.phone.src} alt="" fill sizes="80px" /></span>}
        {serviceDrawings[service.slug]}
      </Link>
    </motion.li>
  );
}

/** The heading in the middle of one screen, with every service around it. */
export function ServiceRing({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });

  return (
    <div className="service-ring" ref={ref}>
      <div className="ring-stage container" data-landing>
        <div className="ring-copy">
          <h2 id="services-heading"><span className="accent">Services</span> we provide.</h2>
          <p>Whether you’re starting fresh or building on what you have, we’ll help you create something that works for your business.</p>
          <Link className="section-link" href="/services">See what each one includes <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <ul className="ring-tiles">
          {items.map((item, index) => <Tile key={item.service.slug} item={item} index={index} progress={scrollYProgress} />)}
        </ul>
      </div>
    </div>
  );
}
