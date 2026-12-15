@group(0) @binding(0) var<uniform> pointer: vec2f;

@vertex fn vertex(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {
  let corners = array(vec2f(-1, -1), vec2f(3, -1), vec2f(-1, 3));
  return vec4f(corners[index], 0, 1);
}

@fragment fn shade(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let delta = (position.xy / vec2f(310, 155) - pointer) * vec2f(2, 1);
  let weight = 1.0 - smoothstep(0.0, 0.48, length(delta));
  return vec4f(vec3f(0.10, 0.36, 0.23) * weight, weight);
}
