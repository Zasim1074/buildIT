"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function ScrollScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!canvas || pathname === "/" || preference.matches) return;

    let disposed = false;
    let cleanup = () => {};
    import("three").then((THREE) => {
      if (disposed) return;
      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.z = 9;
      const contact = pathname === "/contact";
      const geometry = contact ? new THREE.OctahedronGeometry(1.6, 0) : new THREE.TorusGeometry(2.3, 0.018, 6, 140);
      const red = new THREE.MeshBasicMaterial({ color: contact ? 0xffddd5 : 0xf04432, transparent: true, opacity: contact ? 0.22 : 0.6, wireframe: contact });
      const blue = new THREE.MeshBasicMaterial({ color: 0x315cff, transparent: true, opacity: 0.5 });
      const group = new THREE.Group();
      const particlesGeometry = new THREE.BufferGeometry();
      const particlesMaterial = new THREE.PointsMaterial({ color: 0xffe3d7, size: 0.035, transparent: true, opacity: 0.65 });
      if (contact) {
        const crystal = new THREE.Mesh(geometry, red);
        crystal.scale.set(0.8, 1.3, 0.8);
        group.add(crystal);
        const points = new Float32Array(120 * 3);
        for (let i = 0; i < 120; i++) {
          points[i * 3] = Math.sin(i * 12.9898) * 4;
          points[i * 3 + 1] = Math.cos(i * 7.233) * 3;
          points[i * 3 + 2] = Math.sin(i * 3.741) * 2;
        }
        particlesGeometry.setAttribute("position", new THREE.BufferAttribute(points, 3));
        group.add(new THREE.Points(particlesGeometry, particlesMaterial));
      } else {
        for (let i = 0; i < 3; i++) {
          const ring = new THREE.Mesh(geometry, i === 1 ? blue : red);
          ring.rotation.set(i * 0.55, i * 0.48, i * 0.25);
          ring.scale.setScalar(1 + i * 0.16);
          group.add(ring);
        }
      }
      scene.add(group);
      let frame = 0;
      const render = () => {
        frame = 0;
        const progress = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        group.rotation.set(0.25 + progress * 1.3, -0.35 + progress * 1.9, progress * 0.7);
        renderer.render(scene, camera);
      };
      const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
      const resize = () => {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        group.position.x = contact ? (width < 700 ? -1.2 : -2.5) : (width < 700 ? 1.6 : 3.6);
        schedule();
      };
      resize();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", resize);
      cleanup = () => {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", resize);
        if (frame) cancelAnimationFrame(frame);
        geometry.dispose(); particlesGeometry.dispose(); particlesMaterial.dispose(); red.dispose(); blue.dispose(); renderer.dispose();
      };
    }).catch(() => {});
    return () => { disposed = true; cleanup(); };
  }, [pathname]);

  return <canvas ref={canvasRef} className={`scroll-scene${pathname === "/contact" ? " contact-scene" : ""}`} aria-hidden="true" />;
}
