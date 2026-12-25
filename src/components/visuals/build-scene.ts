import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const COLUMNS = 18;
const ROWS = 26;
const CELL = 5 / ROWS;
const LAYER_COLOURS = [0xf2f0ea, 0xf04432, 0x315cff];
const GRAPHITE = 0x1b1d26;

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const ease = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** Same "random" numbers every visit, so the scene never looks different between loads. */
const noise = (seed: number) => { const x = Math.sin(seed * 127.1) * 43758.5453; return x - Math.floor(x); };

/** The Build IT mark on a grid: a square-shouldered B with two rounded bowls. */
function isInsideB(column: number, row: number) {
  const x = column + 0.5;
  const y = row + 0.5; // from the top
  const upper = y < ROWS / 2;
  const width = upper ? COLUMNS - 1 : COLUMNS;
  const radius = 5.6;
  const middle = upper ? ROWS / 4 : ROWS * 0.75;
  const overX = Math.max(0, x - (width - radius));
  const overY = Math.max(0, Math.abs(y - middle) - (ROWS / 4 - radius));
  if (x > width || Math.hypot(overX, overY) > radius) return false;
  // Five rows tall, with the outer two one block shorter, so the end reads as round.
  const holeY = Math.abs(y - middle);
  return !(x > 5 && holeY < 2.1 && x < width - (holeY > 1.5 ? 5.6 : 4.6));
}

type Pose = { x: number; y: number; z: number; rx: number; ry: number; scale: number; lit: number };
export type Shape = "mark" | "ring" | "stairs";
export type View = {
  from: Shape; to: Shape; morph: number;
  /** How far the mark or the stairs are built, 0 to 1. */
  built: number;
  /** Centre as a fraction of the canvas, and height as a fraction of the canvas height. */
  x: number; y: number; size: number;
  turn: number; tilt: number;
};

export function createBuildScene(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance", failIfMajorPerformanceCaveat: true });
  // Browsers without a graphics chip draw in software, at a few frames a second. They get the still instead.
  const context = renderer.getContext();
  const info = context.getExtension("WEBGL_debug_renderer_info");
  if (/swiftshader|llvmpipe|software|basic render/i.test(String(context.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : context.RENDERER)))) {
    renderer.dispose();
    throw new Error("Software WebGL");
  }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const environments = new THREE.PMREMGenerator(renderer);
  const environment = environments.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.22;
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.z = 13;
  const viewHeight = 2 * Math.tan(THREE.MathUtils.degToRad(16)) * 13;

  // The lights travel with the blocks, so every act is lit the same way: bright top left, falling into shadow.
  const lights = new THREE.Group();
  const key = new THREE.PointLight(0xfff1e6, 150, 0);
  key.position.set(-3.4, 4.2, 4.6);
  const warm = new THREE.PointLight(0xf04432, 110, 22);
  warm.position.set(5, -3, 3);
  const cool = new THREE.PointLight(0x315cff, 220, 24);
  cool.position.set(6, 5, -3);
  lights.add(key, warm, cool);
  scene.add(lights);

  const cells: { column: number; row: number; layer: number }[] = [];
  for (let layer = 0; layer < 3; layer++) for (let row = 0; row < ROWS; row++) for (let column = 0; column < COLUMNS; column++) {
    if (isInsideB(column, row)) cells.push({ column, row, layer });
  }
  const count = cells.length;

  const geometry = new RoundedBoxGeometry(CELL * 0.97, CELL * 0.97, CELL * 0.97, 1, 0.016);
  const material = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.35 });
  const blocks = new THREE.InstancedMesh(geometry, material, count);
  blocks.frustumCulled = false;
  const colour = new THREE.Color();
  const graphite = new THREE.Color(GRAPHITE);
  const colours = cells.map((cell, index) => new THREE.Color(LAYER_COLOURS[cell.layer]).multiplyScalar(0.84 + noise(index) * 0.16));
  for (let index = 0; index < count; index++) blocks.setColorAt(index, graphite);

  // The floor: the same blocks, upside down and faint.
  const mirrorMaterial = new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0.2, transparent: true, opacity: 0.1, depthWrite: false });
  const mirror = new THREE.InstancedMesh(geometry, mirrorMaterial, count);
  mirror.frustumCulled = false;
  mirror.instanceMatrix = blocks.instanceMatrix;
  mirror.instanceColor = blocks.instanceColor;
  mirror.scale.y = -1;
  mirror.position.y = -ROWS * CELL - 0.06;

  const dustPoints = new Float32Array(260 * 3);
  for (let i = 0; i < 260; i++) {
    dustPoints[i * 3] = (noise(i + 1) - 0.5) * 22;
    dustPoints[i * 3 + 1] = (noise(i + 300) - 0.5) * 12;
    dustPoints[i * 3 + 2] = (noise(i + 700) - 0.5) * 10 - 3;
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPoints, 3));
  const dustMaterial = new THREE.PointsMaterial({ color: 0xcdd6ff, size: 0.028, transparent: true, opacity: 0.55 });
  const dust = new THREE.Points(dustGeometry, dustMaterial);

  const group = new THREE.Group();
  group.add(blocks, mirror);
  scene.add(group, dust);

  // Six columns, one per process step, each taller than the last.
  const footprint = 9;
  const stepUnit = Math.floor(count / footprint / 21);
  const stairs: { step: number; x: number; y: number; z: number }[] = [];
  for (let step = 0; step < 6; step++) for (let level = 0; level < stepUnit * (step + 1); level++) for (let i = 0; i < footprint; i++) {
    stairs.push({ step, x: (step * 3.3 + (i % 3) - 9.3) * CELL, y: (level - stepUnit * 3) * CELL, z: (Math.floor(i / 3) - 1) * CELL });
  }

  /** A block on its way in: it drops from its loose spot to its place. */
  const settle = (pose: Pose, index: number, arrival: number, time: number) => {
    const loose = 1 - ease(arrival);
    pose.lit = ease((arrival - 0.55) / 0.5); // the light comes on as a block lands
    if (loose <= 0) return pose;
    const angle = noise(index + 11) * Math.PI * 2;
    const reach = 0.3 + noise(index + 23) * 1.9;
    const float = Math.sin(time * 0.7 + index) * 0.06;
    pose.x += Math.cos(angle) * reach * loose;
    pose.y += (0.2 + noise(index + 37) * 1.5 + float) * loose;
    pose.z += Math.sin(angle) * reach * loose;
    pose.rx += (noise(index + 41) - 0.5) * 5 * loose;
    pose.ry += (noise(index + 53) - 0.5) * 5 * loose;
    return pose;
  };

  const place = (shape: Shape, index: number, built: number, time: number): Pose => {
    if (shape === "ring") {
      const angle = (index / count) * Math.PI * 2 + time * 0.05;
      const radius = 3.1 + (noise(index + 61) - 0.5) * 1.1;
      return {
        x: Math.cos(angle) * radius, y: (noise(index + 71) - 0.5) * 0.5, z: Math.sin(angle) * radius,
        rx: noise(index + 81) * 6 + time * 0.1, ry: angle, scale: 0.35 + noise(index + 91) * 0.75, lit: noise(index + 111) > 0.93 ? 0.9 : 0,
      };
    }
    if (shape === "stairs") {
      const spot = stairs[index];
      if (!spot) return { x: 0, y: 0, z: 0, rx: 0, ry: 0, scale: 0, lit: 0 };
      const arrival = built * 6.6 - spot.step - noise(index) * 0.35;
      return settle({ x: spot.x, y: spot.y, z: spot.z, rx: 0, ry: 0, scale: ease(arrival * 2 + 0.4), lit: 1 }, index, arrival, time);
    }
    const { column, row, layer } = cells[index];
    const height = 1 - row / ROWS;
    const arrival = (built * 1.62 - height * 0.85 - noise(index + 5) * 0.3) * 2.4;
    return settle({
      x: (column - COLUMNS / 2 + 0.5 + layer * 0.75 - 0.75) * CELL, y: (ROWS / 2 - row - 0.5) * CELL, z: (1 - layer) * CELL,
      rx: 0, ry: 0, scale: 1, lit: 1,
    }, index, arrival, time);
  };

  const redSample = cells.findIndex((cell) => cell.layer === 1);
  const dummy = new THREE.Object3D();
  let aspect = 1;

  return {
    /** Compiles in the background, so the first frame does not freeze the page. */
    ready: () => renderer.compileAsync(scene, camera),
    resize(width: number, height: number, quality = 1) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 800 ? 1.5 : 1.75) * quality);
      renderer.setSize(width, height, false);
      aspect = width / height;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    },
    render(view: View, time: number, pointerX = 0, pointerY = 0) {
      const morph = ease(view.morph);
      const lamp = 1 - ease(view.morph * 2.6); // out before the blocks drift behind the text
      for (let index = 0; index < count; index++) {
        const pose = place(view.from, index, view.built, time);
        if (morph > 0) {
          // Blocks leave one after another, so a change of shape reads as a stream.
          const t = ease(view.morph * 1.6 - noise(index + 101) * 0.6);
          const next = place(view.to, index, view.built, time);
          pose.x = mix(pose.x, next.x, t); pose.y = mix(pose.y, next.y, t); pose.z = mix(pose.z, next.z, t);
          pose.rx = mix(pose.rx, next.rx, t); pose.ry = mix(pose.ry, next.ry, t); pose.scale = mix(pose.scale, next.scale, t); pose.lit = Math.max(pose.lit * lamp, next.lit * t);
        }
        dummy.position.set(pose.x, pose.y, pose.z);
        dummy.rotation.set(pose.rx, pose.ry, 0);
        dummy.scale.setScalar(Math.max(0.0001, pose.scale));
        dummy.updateMatrix();
        blocks.setMatrixAt(index, dummy.matrix);
        const step = view.from === "stairs" ? stairs[index]?.step : undefined;
        blocks.setColorAt(index, colour.copy(graphite).lerp(step === undefined ? colours[index] : colours[step === 5 ? redSample : 0], pose.lit));
      }
      blocks.instanceMatrix.needsUpdate = true;
      if (blocks.instanceColor) blocks.instanceColor.needsUpdate = true;
      mirror.visible = morph === 0;
      group.position.set((view.x - 0.5) * viewHeight * aspect, (0.5 - view.y) * viewHeight, 0);
      lights.position.copy(group.position);
      group.scale.setScalar((view.size * viewHeight) / (ROWS * CELL));
      group.rotation.set(view.tilt + pointerY * 0.08, view.turn + pointerX * 0.14, 0);
      dust.rotation.y = time * 0.008 + pointerX * 0.02;
      renderer.render(scene, camera);
    },
    dispose() {
      renderer.clear();
      geometry.dispose(); material.dispose(); mirrorMaterial.dispose(); environment.dispose(); environments.dispose(); blocks.dispose(); dustGeometry.dispose(); dustMaterial.dispose(); renderer.dispose();
    },
  };
}
