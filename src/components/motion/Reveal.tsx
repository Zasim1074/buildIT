"use client";

import { motion, type HTMLMotionProps, type Variants } from "motion/react";
import { motionTokens } from "./tokens";

const { ease, duration, stagger, distance } = motionTokens;

const item: Variants = {
  hidden: { opacity: 0, y: distance },
  shown: { opacity: 1, y: 0, transition: { duration: duration.reveal, ease } },
};

const once = { initial: "hidden", whileInView: "shown", viewport: { once: true, margin: "0px 0px -10% 0px" } } as const;

// data-reveal lets globals.css show the content without JavaScript or with reduced motion.

/** Fades and rises once, then stays still. */
export function Reveal(props: HTMLMotionProps<"div">) {
  return <motion.div data-reveal {...once} variants={item} {...props} />;
}

/** Wrap a grid with this and its cells with RevealItem to stagger them. */
export function RevealGroup(props: HTMLMotionProps<"div">) {
  return <motion.div {...once} variants={{ shown: { transition: { staggerChildren: stagger } } }} {...props} />;
}

export function RevealItem(props: HTMLMotionProps<"div">) {
  return <motion.div data-reveal variants={item} {...props} />;
}
