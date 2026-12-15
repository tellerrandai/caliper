import { onSettled } from "solid-js";
import { Loop } from "../web/loop";
import shader from "./hover.wgsl?raw";

async function createHighlight(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const adapter = await navigator.gpu?.requestAdapter({
    powerPreference: "low-power",
  });
  if (!adapter || adapter.info?.isFallbackAdapter || signal.aborted) {
    return;
  }
  const device = await adapter.requestDevice();
  if (signal.aborted) {
    device.destroy();
    return;
  }
  signal.addEventListener("abort", () => device.destroy(), { once: true });
  void device.lost.then(() => {
    canvas.hidden = true;
  });
  const context = canvas.getContext("webgpu");
  if (!context) {
    device.destroy();
    return;
  }
  const format = navigator.gpu.getPreferredCanvasFormat();
  context.configure({ device, format, alphaMode: "premultiplied" });
  const module = device.createShaderModule({ code: shader });
  const pipeline = await device.createRenderPipelineAsync({
    layout: "auto",
    vertex: { module, entryPoint: "vertex" },
    fragment: { module, entryPoint: "shade", targets: [{ format }] },
  });
  if (signal.aborted) {
    return;
  }
  const coordinates = device.createBuffer({
    size: 2 * Float32Array.BYTES_PER_ELEMENT,
    usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
  });
  const group = device.createBindGroup({
    layout: pipeline.getBindGroupLayout(0),
    entries: [{ binding: 0, resource: { buffer: coordinates } }],
  });
  const pointer = new Float32Array(2);
  return (horizontal: number, vertical: number) => {
    pointer.set([horizontal, vertical]);
    device.queue.writeBuffer(coordinates, 0, pointer);
    const encoder = device.createCommandEncoder();
    const pass = encoder.beginRenderPass({
      colorAttachments: [
        {
          view: context.getCurrentTexture().createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0],
        },
      ],
    });
    pass.setPipeline(pipeline);
    pass.setBindGroup(0, group);
    pass.draw(3);
    pass.end();
    device.queue.submit([encoder.finish()]);
  };
}

interface HoverState {
  horizontal: number;
  vertical: number;
  frame: number;
  hasStarted: boolean;
  draw?: (horizontal: number, vertical: number) => void;
}

function listenForHover(container: HTMLElement, canvas: HTMLCanvasElement) {
  const lifecycle = new AbortController();
  const { signal } = lifecycle;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const state: HoverState = {
    horizontal: 0,
    vertical: 0,
    frame: 0,
    hasStarted: false,
  };
  const render = () => {
    state.frame = 0;
    container.style.setProperty("--yaw", (state.horizontal - 0.5) * 8 + "deg");
    container.style.setProperty("--pitch", (0.5 - state.vertical) * 8 + "deg");
    if (state.draw && !canvas.hidden) {
      state.draw(state.horizontal, state.vertical);
      canvas.style.opacity = "1";
    }
  };
  const reset = () => {
    cancelAnimationFrame(state.frame);
    state.frame = 0;
    canvas.style.opacity = "0";
    container.style.removeProperty("--yaw");
    container.style.removeProperty("--pitch");
  };
  container.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch" || motion.matches) {
        return;
      }
      const bounds = container.getBoundingClientRect();
      state.horizontal = (event.clientX - bounds.left) / bounds.width;
      state.vertical = (event.clientY - bounds.top) / bounds.height;
      if (!state.hasStarted) {
        state.hasStarted = true;
        void createHighlight(canvas, signal)
          .then((draw) => {
            state.draw = draw;
            if (
              !signal.aborted &&
              !motion.matches &&
              container.matches(":hover")
            ) {
              render();
            }
          })
          .catch(() => {
            canvas.style.opacity = "0";
          });
      }
      state.frame ||= requestAnimationFrame(render);
    },
    { signal },
  );
  container.addEventListener("pointerleave", reset, { signal });
  container.addEventListener("pointercancel", reset, { signal });
  motion.addEventListener("change", reset, { signal });
  return () => {
    reset();
    lifecycle.abort();
  };
}

export function HeroLoop() {
  onSettled(() => {
    const container = document.querySelector<HTMLElement>(".hero-loop");
    const canvas = container?.querySelector("canvas");
    if (container && canvas) {
      return listenForHover(container, canvas);
    }
  });
  return (
    <div class="hero-loop" aria-hidden="true">
      <div class="loop-plane">
        <Loop />
        <canvas width="310" height="155" />
      </div>
    </div>
  );
}
