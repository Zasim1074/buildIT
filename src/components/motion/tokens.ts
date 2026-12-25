/** Shared motion values. tailwind.css mirrors them as --ease-brand, --hover, --reveal and --hero. */
export const motionTokens = {
  ease: [0.22, 1, 0.36, 1],
  duration: { hover: 0.2, reveal: 0.6, hero: 0.9 },
  distance: 20,
} as const;

/** Mixes a picture with white: 1 leaves it as it is, 1.45 is far back. The same recipe as --faded in tailwind.css. */
export const fade = (brightness: number) => `contrast(${(2 - brightness) / brightness}) brightness(${brightness})`;
