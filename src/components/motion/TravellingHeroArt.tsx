"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, type ReactNode } from "react";

export function TravellingHeroArt({ children }: { children: ReactNode }) {
  const anchor = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const artwork = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const origin = anchor.current;
    const viewport = stage.current;
    const art = artwork.current;
    if (!origin || !viewport || !art) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(origin);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      viewport.dataset.travelling = "";
      let homeX = 0;
      let homeY = 0;

      const render = () => {
        const scroll = Math.max(0, window.scrollY);
        const progress = gsap.utils.clamp(0, 1, scroll / 220);
        const blend = progress * progress * (3 - 2 * progress);
        gsap.set(art, { x: homeX, y: homeY - scroll, opacity: 1 - blend });
      };

      const measure = () => {
        const bounds = origin.getBoundingClientRect();
        homeX = bounds.left;
        homeY = bounds.top + window.scrollY;
        gsap.set(art, { width: bounds.width, height: bounds.height });
        render();
      };

      measure();
      const trigger = ScrollTrigger.create({
        start: 0,
        end: "max",
        refreshPriority: -1,
        onUpdate: render,
        onRefresh: measure,
      });

      return () => {
        trigger.kill();
        delete viewport.dataset.travelling;
        gsap.set(art, { clearProps: "all" });
      };
    });

    return () => media.revert();
  }, []);

  return (
    <div ref={anchor} className="hero-art" aria-hidden="true">
      <div ref={stage} className="hero-art-stage">
        <div ref={artwork} className="hero-art-travel">{children}</div>
      </div>
    </div>
  );
}
