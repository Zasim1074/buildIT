"use client";

import { useEffect, useRef } from "react";
import type { View } from "./build-scene";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * The blocks behind the page. "story" follows the homepage: loose blocks become the mark and scatter as
 * the work arrives, return as a ring for services, then one stair per process step, then the mark again. "ring" and "mark" sit in an inner page's hero.
 */
export function BuildStage({ scene: mode = "story" }: { scene?: "story" | "ring" | "mark" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // CSS shows a still of the finished mark instead.
    const fallBack = () => { canvas.style.opacity = ""; canvas.dataset.fallback = ""; };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return fallBack();
    const get = (selector: string) => document.querySelector<HTMLElement>(selector);
    const hero = get(".hero"), services = get("#services"), work = get("#work"), steps = get(".process-steps"), about = get("#about"), contact = get("#contact");

    /** What to show for a scroll position; `drift` is how far the smoothed scroll trails the real one. */
    const read = (drift: number): View & { opacity: number } => {
      const height = window.innerHeight;
      const wide = window.innerWidth > 1024;
      const short = height < 720;
      const mark = { from: "mark", to: "ring", morph: 0, built: 1, x: wide ? 0.73 : 0.5, y: wide ? 0.53 : short ? 0.66 : 0.63, size: wide ? 0.6 : short ? 0.24 : 0.34, turn: -0.42, tilt: 0.08, opacity: 1 } as const;
      if (mode === "mark") return { ...mark, x: 0.2, y: 0.74, size: 0.3, opacity: wide ? 1 : 0 };
      if (mode === "ring") return { ...mark, from: "ring", x: wide ? 0.84 : 0.8, y: 0.5, size: wide ? 0.75 : 0.5, turn: 0.3, tilt: 0.5, opacity: wide ? 0.9 : 0.4 };
      if (!hero || !services || !work || !steps || !about || !contact) return mark;
      const top = (element: HTMLElement) => element.getBoundingClientRect().top + drift;
      const enter = (element: HTMLElement) => clamp(1 - top(element) / height);

      const closing = enter(contact);
      if (closing > 0) return { ...mark, built: closing * 1.05, x: 0.2, y: 0.68 + top(contact) / height, size: 0.32, turn: -0.42 - (1 - closing) * 0.8, opacity: wide ? closing : 0 };
      const climb = enter(steps);
      if (climb > 0) {
        const built = clamp((height * 0.65 - top(steps)) / steps.offsetHeight);
        return { from: "stairs", to: "ring", morph: 0, built, x: 0.21, y: 0.72, size: 0.42, turn: -0.5 + built * 0.35, tilt: 0.22, opacity: wide ? clamp(climb * 2) * (1 - enter(about)) : 0 };
      }
      const listed = enter(services);
      if (listed > 0) {
        // Gone before the stairs begin, which take over when the process section enters.
        const leaving = clamp((services.getBoundingClientRect().bottom + drift - height) / (height * 0.4));
        return { ...mark, from: "ring", x: wide ? 0.81 : 0.75, y: 0.5, size: mark.size * 1.5, turn: 0.48 + listed * 0.3, tilt: 0.5, opacity: listed * leaving * (wide ? 0.7 : 0.35) };
      }
      const built = clamp(-top(hero) / Math.max(1, hero.offsetHeight - height));
      const morph = enter(work);
      return {
        ...mark, morph, built: 0.36 + built * 0.64,
        x: mark.x + morph * (wide ? 0.08 : 0.25), y: mark.y - morph * 0.2, size: mark.size * (1 + morph * 0.5),
        turn: mark.turn - (1 - built) * 0.35 + morph * 0.9, tilt: mark.tilt + morph * 0.42,
        opacity: 1 - clamp(morph * 1.25),
      };
    };

    // The second headline line turns red as the mark is built, with or without WebGL.
    const tint = () => {
      if (hero && mode === "story") hero.style.setProperty("--built", String(clamp(-hero.getBoundingClientRect().top / Math.max(1, hero.offsetHeight - window.innerHeight))));
    };
    tint();
    window.addEventListener("scroll", tint, { passive: true });

    let disposed = false;
    let stop = () => {};
    const start = () => import("./build-scene").then(async ({ createBuildScene }) => {
      if (disposed) return;
      let scene: ReturnType<typeof createBuildScene>;
      try { scene = createBuildScene(canvas); } catch { return fallBack(); } // no WebGL, or only a slow software version of it
      await scene.ready();
      if (disposed) return scene.dispose();
      let frame = 0;
      let smooth = window.scrollY;
      let time = 0;
      let last = 0;
      let pace = 16;
      let quality = 1;
      const pointer = { x: 0, y: 0, toX: 0, toY: 0 };

      const draw = (now: number) => {
        frame = 0;
        const step = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
        // A slow graphics chip gets fewer pixels rather than a slow page.
        pace += ((last ? Math.min(100, now - last) : 16) - pace) * 0.04;
        if (pace > 45 && quality <= 0.5) { stop(); return fallBack(); }
        if (pace > 26 && quality > 0.5) { quality -= 0.25; pace = 16; scene.resize(canvas.clientWidth, canvas.clientHeight, quality); }
        last = now;
        time += step;
        const gap = window.scrollY - smooth;
        smooth = Math.abs(gap) > window.innerHeight * 1.5 ? window.scrollY : smooth + gap * (1 - Math.exp(-step * 9));
        pointer.x += (pointer.toX - pointer.x) * 0.06;
        pointer.y += (pointer.toY - pointer.y) * 0.06;
        const view = read(window.scrollY - smooth);
        canvas.style.opacity = String(view.opacity);
        const visible = view.opacity > 0.01 && (mode === "story" || canvas.getBoundingClientRect().bottom > 0);
        if (visible) scene.render(view, time, pointer.x, pointer.y);
        if (visible || Math.abs(gap) > 1) wake();
        else last = 0;
      };
      const wake = () => { if (!frame && !document.hidden) frame = requestAnimationFrame(draw); };
      const resize = () => { scene.resize(canvas.clientWidth, canvas.clientHeight, quality); wake(); };
      const move = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        pointer.toX = event.clientX / window.innerWidth * 2 - 1;
        pointer.toY = event.clientY / window.innerHeight * 2 - 1;
      };
      const observer = new ResizeObserver(resize);
      observer.observe(canvas);
      window.addEventListener("scroll", wake, { passive: true });
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("visibilitychange", wake);
      canvas.dataset.ready = "";
      stop = () => {
        observer.disconnect();
        window.removeEventListener("scroll", wake);
        window.removeEventListener("pointermove", move);
        document.removeEventListener("visibilitychange", wake);
        cancelAnimationFrame(frame);
        scene.dispose();
      };
    }).catch(fallBack);

    // After load, so the 3D code never competes with the first paint.
    let idle = 0;
    const queue = () => { idle = window.setTimeout(start, 60); };
    if (document.readyState === "complete") queue(); else window.addEventListener("load", queue, { once: true });

    return () => {
      disposed = true;
      window.clearTimeout(idle);
      window.removeEventListener("load", queue);
      window.removeEventListener("scroll", tint);
      stop();
    };
  }, [mode]);

  return <canvas ref={canvasRef} className={`build-stage build-stage-${mode}`} aria-hidden="true" />;
}
