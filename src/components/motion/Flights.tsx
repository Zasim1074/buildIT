"use client";

import { useEffect, useRef } from "react";
import { pinQuery } from "@/components/motion/ProjectGallery";
import { fade } from "@/components/motion/tokens";

// Two elements with the same data-fly are two stops of one picture. Between them a copy travels,
// placed only by scroll position, so scrolling up plays it backwards. Without JavaScript or with
// reduced motion nothing here runs and every stop simply shows its own picture.

// Back to front, matching how the screens overlap in the opening and in the deck.
const paintOrder = ["blue-ribbon-bakery", "trackhire", "hotel-sanwariya", "llm-reliability-lab", "phone"];
// A picture leaves once its centre is above `leave`, and has landed once the next stop's centre is above `land` (shares of the screen).
// Where the projects are a row to swipe it leaves later, so there is time for that.
const leave = () => window.matchMedia(pinQuery).matches ? 0.45 : 0.2;
const land = 0.58;
// Stops further apart than this many screens stay put. Less on upright screens, where a picture has no free lane beside the text.
const reach = () => window.innerWidth > window.innerHeight ? 2.4 : 1.3;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (from: number, to: number, t: number) => from + (to - from) * t;
const brightness = (style: CSSStyleDeclaration) => Number(/brightness\(([\d.]+)\)/.exec(style.filter)?.[1] ?? 1);

type Hop = { from: HTMLElement; to: HTMLElement; group: string; ghost?: HTMLElement };

function copyOf(stop: HTMLElement) {
  const copy = stop.cloneNode(true) as HTMLElement;
  copy.removeAttribute("data-fly");
  copy.removeAttribute("data-away");
  copy.style.cssText = "position:absolute;inset:0;width:100%;height:100%;max-height:none;margin:0;aspect-ratio:auto;translate:none;transform:none;filter:none;opacity:1;border-radius:inherit";
  copy.querySelectorAll("img").forEach((image) => { image.loading = "eager"; image.decoding = "sync"; });
  return copy;
}

export function Flights() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const motionAllowed = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!layer) return;
    let hops: Hop[] = [];
    let frame = 0;
    let until = 0;

    const reset = () => {
      layer.replaceChildren();
      document.querySelectorAll("[data-away]").forEach((stop) => stop.removeAttribute("data-away"));
    };

    const collect = () => {
      reset();
      hops = [];
      if (motionAllowed.matches) {
        const journeys = new Map<string, HTMLElement[]>();
        document.querySelectorAll<HTMLElement>("main [data-fly]").forEach((stop) => {
          if (stop.offsetWidth) journeys.set(stop.dataset.fly!, [...(journeys.get(stop.dataset.fly!) ?? []), stop]);
        });
        [...journeys].sort(([a], [b]) => paintOrder.indexOf(a) - paintOrder.indexOf(b))
          .forEach(([, stops]) => stops.slice(1).forEach((to, index) => hops.push({ from: stops[index], to, group: [stops[index], to].map((stop) => stop.closest("section")?.className).join(">") })));
      }
      // At once, not next frame: otherwise every stop would flash its picture.
      until = performance.now() + 500;
      cancelAnimationFrame(frame);
      place();
    };

    const place = () => {
      const screen = window.innerHeight;
      const origin = layer.getBoundingClientRect();
      const away = new Map<HTMLElement, boolean>();

      // Read everything first, then write, so the browser lays the page out once.
      const measured = hops.map((hop) => {
        const a = hop.from.getBoundingClientRect();
        const b = hop.to.getBoundingClientRect();
        const aY = a.top + a.height / 2;
        // A phone low on its card lands with the card: in the pinned deck its own centre never gets high enough.
        const spot = (hop.to.closest("[data-landing]") ?? hop.to).getBoundingClientRect();
        const bY = spot.top + spot.height / 2;
        const pageY = aY + window.scrollY;
        // Pictures on the opening screen set off with the first scroll.
        const gone = (pageY < screen ? pageY : screen * leave()) - aY;
        return { hop, a, b, gone, left: bY - screen * land, near: bY - aY < screen * reach(), soon: bY < screen * 2.5 };
      });
      // Pictures going the same way leave together and change size together, so they never overlap in the wrong order.
      const start = new Map<string, number>();
      measured.forEach(({ hop, gone, near }) => near && start.set(hop.group, Math.min(gone, start.get(hop.group) ?? Infinity)));
      const lead = new Map<string, number>();
      const flights = measured.map((item) => {
        const { hop, left, near } = item;
        const gone = start.get(hop.group) ?? 0;
        const progress = left <= 0 ? 1 : gone <= 0 || !near ? 0 : clamp(gone / (gone + left));
        lead.set(hop.group, Math.max(progress, lead.get(hop.group) ?? 0));
        const flying = progress > 0 && progress < 1;
        return { ...item, progress, flying, from: flying ? getComputedStyle(hop.from) : null, to: flying ? getComputedStyle(hop.to) : null };
      });

      for (const { hop, a, b, progress, near, flying, soon, from, to } of flights) {
        // A stop is empty before its picture arrives and after it leaves.
        if (near || progress === 1) {
          away.set(hop.from, away.get(hop.from) || progress > 0);
          away.set(hop.to, progress < 1);
        }
        // Built a little early, so the copied images are ready when the flight begins.
        if (!hop.ghost && soon) {
          hop.ghost = document.createElement("div");
          hop.ghost.className = "flight";
          hop.ghost.append(copyOf(hop.from), copyOf(hop.to));
          layer.append(hop.ghost);
        }
        if (!hop.ghost) continue;
        hop.ghost.style.visibility = flying ? "visible" : "hidden";
        if (!from || !to) continue;
        // Down first, then across, to stay clear of the text.
        const together = lead.get(hop.group) ?? progress;
        const across = ease(clamp((together - 0.25) / 0.6));
        const size = ease(together);
        const style = hop.ghost.style;
        const width = mix(a.width, b.width, size);
        const height = mix(a.height, b.height, size);
        const x = mix(a.left + a.width / 2, b.left + b.width / 2, across) - width / 2 - origin.left;
        const y = mix(a.top + a.height / 2, b.top + b.height / 2, progress) - height / 2 - origin.top;
        // Real width and height, not scale: the two stops crop the picture differently, and scale would stretch it.
        style.width = `${width}px`;
        style.height = `${height}px`;
        style.transform = `translate3d(${x}px,${y}px,0)`;
        style.borderRadius = `${mix(parseFloat(from.borderTopLeftRadius), parseFloat(to.borderTopLeftRadius), size)}px`;
        style.filter = fade(mix(brightness(from), brightness(to), size));
        (hop.ghost.lastElementChild as HTMLElement).style.opacity = String(ease(clamp((progress - 0.3) / 0.5)));
      }
      away.forEach((value, stop) => stop.toggleAttribute("data-away", value));

      // Springs in the deck settle just after the last scroll event, so follow them briefly.
      frame = performance.now() < until ? requestAnimationFrame(place) : 0;
    };

    const request = () => {
      until = performance.now() + 500;
      if (!frame) frame = requestAnimationFrame(place);
    };

    // Any change of layout can add, hide or move stops: a new width, or a service opened on a phone.
    const observer = new ResizeObserver(collect);
    observer.observe(document.body);
    // Capture also hears the row of projects being swiped.
    window.addEventListener("scroll", request, { passive: true, capture: true });
    window.addEventListener("resize", request);
    motionAllowed.addEventListener("change", collect);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", request, { capture: true });
      window.removeEventListener("resize", request);
      motionAllowed.removeEventListener("change", collect);
      reset();
    };
  }, []);

  return <div ref={layerRef} className="flights" aria-hidden="true" inert />;
}
