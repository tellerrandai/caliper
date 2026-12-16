import { onSettled } from "solid-js";

import { Loop } from "../web/loop";
import shader from "./loop.wgsl?raw";

const segments = 384;
const strands = 24;
const viewWidth = 604;
const periodInSeconds = 14;
const responseInMs = 95;
const maxPixelRatio = 2;
const floatsPerScene = 6;

async function startLoop(
  canvas: HTMLCanvasElement,
  svg: SVGSVGElement,
  controller: AbortController,
) {
  const { signal } = controller;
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
  const context = canvas.getContext("webgpu");

  if (!context) {
    device.destroy();

    return;
  }

  const format = navigator.gpu.getPreferredCanvasFormat();
  const module = device.createShaderModule({ code: shader });
  const blend: GPUBlendComponent = {
    srcFactor: "one",
    dstFactor: "one-minus-src-alpha",
  };
  const pipeline = await device.createRenderPipelineAsync({
    layout: "auto",
    vertex: { module, entryPoint: "vertex", constants: { segments, strands } },
    primitive: { topology: "triangle-strip" },
    fragment: {
      module,
      entryPoint: "shade",
      targets: [{ format, blend: { color: blend, alpha: blend } }],
    },
  });

  if (signal.aborted) {
    return;
  }

  context.configure({ device, format, alphaMode: "premultiplied" });
  const scene = new Float32Array(floatsPerScene);
  const uniforms = device.createBuffer({
    size: scene.byteLength,
    usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
  });
  const group = device.createBindGroup({
    layout: pipeline.getBindGroupLayout(0),
    entries: [{ binding: 0, resource: { buffer: uniforms } }],
  });
  const state = {
    frame: 0,
    lastTime: 0,
    visible: false,
    ready: false,
    phase: 0,
  };
  const pointer = { x: 0, y: 0, strength: 0 };
  const target = { ...pointer };
  const resize = new ResizeObserver(([entry]) => {
    const widthInPixels = Math.max(
      2,
      Math.round(
        entry.contentRect.width * Math.min(devicePixelRatio, maxPixelRatio),
      ),
    );
    canvas.width = widthInPixels;
    canvas.height = Math.round(widthInPixels / 2);
  });
  resize.observe(svg);

  const stop = () => {
    cancelAnimationFrame(state.frame);
    state.frame = 0;
  };

  const draw = (time: number) => {
    const elapsed = Math.min(64, time - state.lastTime);
    state.lastTime = time;
    const easing = 1 - Math.exp(-elapsed / responseInMs);
    pointer.x += (target.x - pointer.x) * easing;
    pointer.y += (target.y - pointer.y) * easing;
    pointer.strength += (target.strength - pointer.strength) * easing;
    state.phase = (state.phase + elapsed / 1_000) % periodInSeconds;
    scene.set([
      pointer.x,
      pointer.y,
      pointer.strength,
      (state.phase * 2 * Math.PI) / periodInSeconds,
      viewWidth / canvas.width,
    ]);
    device.queue.writeBuffer(uniforms, 0, scene);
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
    pass.draw((segments + 1) * 2, strands);
    pass.end();
    device.queue.submit([encoder.finish()]);

    if (!state.ready) {
      svg.pauseAnimations();
      state.ready = true;
      canvas.hidden = false;
    }

    state.frame = requestAnimationFrame(draw);
  };

  const sync = () => {
    if (!state.visible || document.hidden) {
      target.strength = 0;
      pointer.strength = 0;
      stop();
    } else if (!state.frame) {
      state.lastTime = performance.now();

      if (!state.ready) {
        state.phase = svg.getCurrentTime() % periodInSeconds;
      }

      state.frame = requestAnimationFrame(draw);
    }
  };

  const visibility = new IntersectionObserver(([entry]) => {
    state.visible = entry.isIntersecting;
    sync();
  });
  visibility.observe(svg);
  document.addEventListener("visibilitychange", sync, { signal });
  canvas.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") {
        return;
      }

      const bounds = canvas.getBoundingClientRect();
      target.x =
        ((event.clientX - bounds.left) / bounds.width - 0.5) * viewWidth;
      target.y =
        (((event.clientY - bounds.top) / bounds.height - 0.5) * viewWidth) / 2;

      if (pointer.strength < 0.01) {
        pointer.x = target.x;
        pointer.y = target.y;
      }

      target.strength = 1;
    },
    { signal },
  );

  const release = () => {
    target.strength = 0;
  };

  canvas.addEventListener("pointerleave", release, { signal });
  canvas.addEventListener("pointercancel", release, { signal });

  const cleanup = () => {
    stop();
    visibility.disconnect();
    resize.disconnect();
    canvas.hidden = true;
    svg.unpauseAnimations();
  };

  signal.addEventListener("abort", cleanup, { once: true });
  void device.lost.then(() => controller.abort());
}

export function HeroLoop() {
  onSettled(() => {
    const canvas =
      document.querySelector<HTMLCanvasElement>(".hero-loop canvas");
    const svg = document.querySelector<SVGSVGElement>(".hero-loop svg");

    if (!canvas || !svg) {
      return;
    }

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const lifecycle = { controller: new AbortController() };

    const update = () => {
      lifecycle.controller.abort();

      if (!motion.matches) {
        const controller = new AbortController();
        lifecycle.controller = controller;
        void startLoop(canvas, svg, controller).catch(() => controller.abort());
      }
    };

    update();
    motion.addEventListener("change", update);

    return () => {
      motion.removeEventListener("change", update);
      lifecycle.controller.abort();
    };
  });

  return (
    <div class="hero-loop" aria-hidden="true">
      <Loop />
      <canvas hidden />
    </div>
  );
}
