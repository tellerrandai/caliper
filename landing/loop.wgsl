struct Scene {
  pointer: vec2f,
  strength: f32,
  phase: f32,
  pixel: f32,
}

@group(0) @binding(0) var<uniform> scene: Scene;
override segments: u32;
override strands: u32;
const extent = vec2f(302.0, 151.0);

struct Vertex {
  @builtin(position) position: vec4f,
  @location(0) distance: f32,
  @location(1) color: vec4f,
}

fn cubic(a: vec2f, b: vec2f, c: vec2f, d: vec2f, t: f32) -> vec2f {
  let s = 1.0 - t;
  return s*s*s*a + 3.0*s*t*(s*b + t*c) + t*t*t*d;
}

// Each lobe has four cubic arcs, traversed in opposite horizontal directions.
fn curve(progress: f32, radius: f32, height: f32, center: f32, tilt: f32, depth: f32) -> vec2f {
  let arc = progress - 8.0 * floor(progress / 8.0);
  let side = select(1.0, -1.0, arc >= 4.0);
  let local = arc % 4.0;
  let vertical = select(1.0, -1.0, local >= 2.0);
  let t = min(local, 4.0 - local);
  let shoulder = radius * 0.61;
  let lift = tilt * side;
  let peak = vec2f(shoulder, lift + vertical * height);
  var point: vec2f;
  if (t < 1.0) {
    point = cubic(vec2f(0.0, center),
      vec2f(shoulder * 0.52, center + vertical * height * 0.63),
      vec2f(shoulder * 0.62, peak.y), peak, t);
  } else {
    point = cubic(peak, vec2f(radius * 0.83, peak.y),
      vec2f(radius, lift + vertical * height * 0.56), vec2f(radius, lift), t - 1.0);
  }
  point.x *= side;
  let delta = point - scene.pointer;
  let falloff = 1.0 - smoothstep(0.0, 95.0, length(delta));
  let edge = min(extent.x - abs(point.x), extent.y - abs(point.y));
  let margin = smoothstep(0.0, 29.0, edge);
  return point + delta * falloff * margin * scene.strength * mix(0.72, 0.32, depth);
}

fn ember(t: f32) -> vec3f {
  let orange = vec3f(255, 99, 64);
  let red = vec3f(243, 52, 25);
  let scarlet = vec3f(245, 38, 18);
  let dark = vec3f(214, 28, 12);
  return mix(mix(mix(orange, red, saturate(t / 0.38)), scarlet,
    saturate((t - 0.38) / 0.32)), dark, saturate((t - 0.7) / 0.3)) / 255.0;
}

@vertex fn vertex(@builtin(vertex_index) index: u32, @builtin(instance_index) strand: u32) -> Vertex {
  let depth = f32(strand) / f32(strands - 1u);
  let wave = scene.phase - depth * 3.2;
  let radius = 246.0 - (depth - 0.5) * 68.0 + 7.0 * cos(wave);
  let height = 94.0 - (depth - 0.5) * 55.0 + 7.0 * sin(wave);
  let center = 15.0 * (depth - 0.5) + 5.0 * sin(wave);
  let tilt = 27.0 * (depth - 0.5) + 6.0 * cos(wave);
  let t = f32(index / 2u) * 8.0 / f32(segments);
  let point = curve(t, radius, height, center, tilt, depth);
  let tangent = curve(t + 0.005, radius, height, center, tilt, depth)
              - curve(t - 0.005, radius, height, center, tilt, depth);
  let normal = normalize(vec2f(-tangent.y, tangent.x));
  let distance = select(-1.0, 1.0, index % 2u == 1u) * (0.575 + scene.pixel);
  let clip = (point + normal * distance) / extent;
  let uv = 0.5 + point / (2.0 * vec2f(radius, height + abs(tilt)));
  return Vertex(vec4f(clip.x, -clip.y, 0, 1), distance,
    vec4f(ember(dot(uv, vec2f(0.15, 1.0)) / 1.0225), 1.0 - depth * 0.82));
}

@fragment fn shade(input: Vertex) -> @location(0) vec4f {
  let coverage = saturate((0.575 - abs(input.distance)) / scene.pixel + 0.5);
  let alpha = coverage * input.color.a;
  return vec4f(input.color.rgb * alpha, alpha);
}
