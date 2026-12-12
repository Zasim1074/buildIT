"use client";

import { useEffect, useRef } from "react";

export function AbstractVisual() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let cleanup = () => {};
    import("three").then((THREE) => {
      if (disposed) return;
      let renderer: import("three").WebGLRenderer;
      try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      element.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
      camera.position.z = 6;
      const geometry = new THREE.TorusKnotGeometry(1.35, 0.32, 180, 20, 2, 3);
      const material = new THREE.MeshStandardMaterial({ color: 0x9b4936, metalness: 0.55, roughness: 0.34 });
      const shape = new THREE.Mesh(geometry, material);
      scene.add(shape, new THREE.AmbientLight(0xffffff, 1.4));
      const light = new THREE.DirectionalLight(0xbcc8ff, 3);
      light.position.set(3, 3, 5);
      scene.add(light);
      const resize = () => { const { clientWidth, clientHeight } = element; if (!clientWidth || !clientHeight) return; camera.aspect = clientWidth / clientHeight; camera.updateProjectionMatrix(); renderer.setSize(clientWidth, clientHeight); };
      const observer = new ResizeObserver(resize);
      observer.observe(element);
      resize();
      let frame = 0;
      const render = () => { if (document.visibilityState === "visible") { shape.rotation.x += 0.002; shape.rotation.y += 0.003; renderer.render(scene, camera); } frame = requestAnimationFrame(render); };
      render();
      cleanup = () => { cancelAnimationFrame(frame); observer.disconnect(); geometry.dispose(); material.dispose(); renderer.dispose(); renderer.domElement.remove(); };
    }).catch(() => {});
    return () => { disposed = true; cleanup(); };
  }, []);

  return <div ref={container} className="abstract-visual" aria-hidden="true"><div className="visual-fallback" /></div>;
}
