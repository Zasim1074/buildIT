"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type FocusEvent } from "react";
import { serviceDemos } from "@/components/motion/ServiceDemos";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Project, Service } from "@/types";

type Item = { service: Service; examples: Project[] };

// Scroll between two scenes, in scene heights. Keep in step with the pinned block in scenes.css.
const step = 1.25;

function Scene({ item: { service, examples }, index, at }: { item: Item; index: number; at: MotionValue<number> }) {
  // 0 when this scene has just filled the screen, 1 when the next one has covered it.
  const covered = useTransform(at, [index + 0.2, index + 1], [0, 1]);
  const scale = useTransform(covered, [0, 1], [1, 0.92]);
  const shade = useTransform(covered, [0, 1], [0, 0.7]);
  const demo = serviceDemos[service.slug];
  const [main, second] = examples;
  const phone = second ? undefined : main?.tour.phone;
  const [first, ...rest] = service.shortTitle.split(" ");

  return (
    <motion.article className="scene" data-service={service.slug} data-landing style={{ scale }}>
      <div className="scene-copy">
        <h3><span className="accent">{first}</span>{rest.length > 0 && ` ${rest.join(" ")}`}</h3>
        <p>{service.benefit}</p>
        <ul>{service.deliverables.slice(0, 3).map((line) => <li key={line}>{line}</li>)}</ul>
        <ButtonLink href={`/services#${service.slug}`}>See what’s included<span className="sr-only"> in {service.title}</span></ButtonLink>
        <small>{demo ? demo.hint : `Shown: ${examples.map((example) => `${example.title} (${example.status.toLowerCase()})`).join(", ")}`}</small>
      </div>
      <div className="scene-stage">
        {demo?.demo}
        {main && (
          <div className="scene-work" data-with={second ? "second" : phone ? "phone" : undefined}>
            <Link href={`/work/${main.slug}`} aria-label={`${main.title} case study`} className="hero-screen scene-screen" data-fly={index === 0 ? main.slug : undefined}><Image src={main.image} alt="" fill sizes="(max-width: 1024px) 92vw, 50vw" /></Link>
            {second && <Link href={`/work/${second.slug}`} aria-label={`${second.title} case study`} className="hero-screen scene-second" data-fly={index === 0 ? second.slug : undefined}><Image src={second.image} alt="" fill sizes="(max-width: 1024px) 50vw, 26vw" /></Link>}
            {/* Same destination as the screen behind it, so keyboards and screen readers get one link, not two. */}
            {phone && <Link href={`/work/${main.slug}`} tabIndex={-1} aria-hidden="true" className="hero-screen hero-phone"><Image src={phone.src} alt="" fill sizes="200px" /></Link>}
          </div>
        )}
      </div>
      <motion.div className="scene-shade" aria-hidden="true" style={{ opacity: shade }} />
    </motion.article>
  );
}

/** Each service fills the screen; the next one slides over it. */
export function ServiceScenes({ items }: { items: Item[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const at = useTransform(scrollYProgress, [0, 1], [0, items.length - 1]);

  // A covered scene still counts as on screen, so tabbing back to it would not scroll by itself.
  const reveal = (index: number) => (event: FocusEvent<HTMLLIElement>) => {
    const list = ref.current;
    if (!list || !event.target.matches(":focus-visible") || getComputedStyle(event.currentTarget).position !== "sticky") return;
    window.scrollTo({ top: list.getBoundingClientRect().top + window.scrollY + index * step * event.currentTarget.offsetHeight, behavior: "instant" });
  };

  return (
    <ol className="scenes" ref={ref}>
      {items.map((item, index) => <li key={item.service.slug} onFocus={reveal(index)}><Scene item={item} index={index} at={at} /></li>)}
    </ol>
  );
}
