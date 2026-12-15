import { createSignal, For, Show, onSettled } from "solid-js";
const lineCount = 24;
const depths = Array.from(
  { length: lineCount },
  (_, index) => index / (lineCount - 1),
);
const frameCount = 24;
const phases = Array.from(
  { length: frameCount + 1 },
  (_, frame) => (frame * 2 * Math.PI) / frameCount,
);

function contour(depth: number, phase: number) {
  const offset = depth - 0.5;
  const wave = phase - depth * 3.2;
  const radius = 246 - offset * 68 + 7 * Math.cos(wave);
  const height = 94 - offset * 55 + 7 * Math.sin(wave);
  const shoulder = radius * 0.61;
  const bend = height * 0.56;
  const center = 15 * offset + 5 * Math.sin(wave);
  const tilt = 27 * offset + 6 * Math.cos(wave);
  return [
    "M",
    0,
    center,
    "C",
    shoulder * 0.52,
    center + height * 0.63,
    shoulder * 0.62,
    height + tilt,
    shoulder,
    height + tilt,
    "C",
    radius * 0.83,
    height + tilt,
    radius,
    bend + tilt,
    radius,
    tilt,
    "S",
    radius * 0.83,
    tilt - height,
    shoulder,
    tilt - height,
    "C",
    shoulder * 0.62,
    tilt - height,
    shoulder * 0.52,
    center - height * 0.63,
    0,
    center,
    "S",
    -shoulder * 0.62,
    height - tilt,
    -shoulder,
    height - tilt,
    "C",
    -radius * 0.83,
    height - tilt,
    -radius,
    bend - tilt,
    -radius,
    -tilt,
    "S",
    -radius * 0.83,
    -height - tilt,
    -shoulder,
    -height - tilt,
    "C",
    -shoulder * 0.62,
    -height - tilt,
    -shoulder * 0.52,
    center - height * 0.63,
    0,
    center,
    "Z",
  ]
    .map((value) => (typeof value === "number" ? value.toFixed(2) : value))
    .join(" ");
}

export function Loop(props: { paused?: boolean }) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const [animated, setAnimated] = createSignal(!motion.matches);
  onSettled(() => {
    const update = () => setAnimated(!motion.matches);
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  });
  return (
    <svg
      class="art"
      aria-hidden="true"
      viewBox="-302 -151 604 302"
      fill="none"
      stroke-width="1.15"
    >
      <defs>
        <linearGradient id="ember" x1="0" y1="0" x2=".15" y2="1">
          <stop stop-color="#ff6340" />
          <stop offset=".38" stop-color="var(--brand)" />
          <stop offset=".7" stop-color="#f52612" />
          <stop offset="1" stop-color="#d61c0c" />
        </linearGradient>
      </defs>
      <For each={depths}>
        {(depth) => (
          <path
            d={contour(depth, 0)}
            stroke="url(#ember)"
            opacity={1 - depth * 0.82}
          >
            <Show when={animated() && !props.paused}>
              <animate
                attributeName="d"
                dur="14s"
                repeatCount="indefinite"
                values={phases.map((phase) => contour(depth, phase)).join(";")}
              />
            </Show>
          </path>
        )}
      </For>
    </svg>
  );
}
