import { createSignal, For, Show, onSettled } from "solid-js";

const strandCount = 32;
const depths = Array.from(
  { length: strandCount },
  (_, index) => index / (strandCount - 1),
);
const frameCount = 16;
const phases = Array.from(
  { length: frameCount + 1 },
  (_, frame) => (frame * Math.PI * 2) / frameCount,
);

function ribbon(depth: number, phase: number, front: boolean) {
  const side = front ? 1 : -1;
  const offset = depth - 0.5;
  const twist = phase + offset * 2.7;
  const width = 254 + offset * 59 + 8 * Math.cos(twist);
  const lift = 32 + offset * 14 + 9 * Math.sin(twist);
  const crest = 91 + offset * side * 62 + 14 * Math.cos(twist + side);
  const trough = 91 - offset * side * 55 + 13 * Math.sin(twist - side);
  const weave = offset * 36 + 5 * Math.sin(twist);
  const center = weave * side;
  const left = lift + weave * 0.4;
  const right = -lift + weave * 0.4;
  const shoulder = width * 0.62;
  return [
    "M",
    -width,
    left,
    "C",
    -width,
    left + side * trough * 0.65,
    -width * 0.84,
    left + side * trough,
    -shoulder,
    left + side * trough,
    "C",
    -shoulder * 0.61,
    left + side * trough,
    -width * 0.23,
    center + side * 56,
    0,
    center,
    "S",
    shoulder * 0.61,
    right - side * crest,
    shoulder,
    right - side * crest,
    "C",
    width * 0.84,
    right - side * crest,
    width,
    right - side * crest * 0.65,
    width,
    right,
  ]
    .map((value) => (typeof value === "number" ? value.toFixed(1) : value))
    .join(" ");
}

export function HeroLoop() {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const [isAnimated, setAnimated] = createSignal(!motion.matches);
  onSettled(() => {
    const update = () => setAnimated(!motion.matches);
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  });
  return (
    <svg class="art" aria-hidden="true" viewBox="-310 -185 620 370" fill="none">
      <defs>
        <linearGradient id="fire" x1="0" x2="1" y1="0" y2=".22">
          <stop stop-color="#ab1006" />
          <stop offset=".14" stop-color="#ff3414" />
          <stop offset=".34" stop-color="#ff7b43" />
          <stop offset=".47" stop-color="#ff300b" />
          <stop offset=".64" stop-color="#ff3d11" />
          <stop offset=".82" stop-color="#ff9460" />
          <stop offset="1" stop-color="#ed1905" />
        </linearGradient>
        <linearGradient id="shadow">
          <stop stop-color="#fc260c" />
          <stop offset=".24" stop-color="#ff5426" />
          <stop offset=".47" stop-color="#550600" />
          <stop offset=".58" stop-color="#300404" />
          <stop offset=".8" stop-color="#ff3010" />
          <stop offset="1" stop-color="#eb2408" />
        </linearGradient>
      </defs>
      <For each={[false, true]}>
        {(front) => (
          <g stroke={front ? "url(#fire)" : "url(#shadow)"}>
            <For each={depths}>
              {(depth, index) => {
                const pathId = (front ? "rise-" : "fall-") + index();
                return (
                  <>
                    <path
                      id={pathId}
                      d={ribbon(depth, 0, front)}
                      stroke-width={depth === 1 ? 1.8 : 1.05}
                      opacity={0.24 + 0.76 * depth}
                    >
                      <Show when={isAnimated()}>
                        <animate
                          attributeName="d"
                          dur="12s"
                          repeatCount="indefinite"
                          values={phases
                            .map((phase) => ribbon(depth, phase, front))
                            .join(";")}
                        />
                      </Show>
                    </path>
                    <Show when={isAnimated() && index() % 3 === 1}>
                      <use
                        href={"#" + pathId}
                        stroke="#ffce91"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-dasharray="1 9 2 14 26 1800"
                        opacity={0.3 + depth * 0.55}
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          values={front ? "65;-815" : "-815;65"}
                          dur="5s"
                          begin={-depth * 0.95 - (front ? 0 : 2.5) + "s"}
                          repeatCount="indefinite"
                        />
                      </use>
                    </Show>
                  </>
                );
              }}
            </For>
          </g>
        )}
      </For>
    </svg>
  );
}
