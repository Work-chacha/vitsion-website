// Shaders for <HoloPosterCard />.
// Adapted from React Bits' <HoloCard /> (https://reactbits.dev/components/holo-card), reduced to the
// "glitter" foil and changed so the foil only covers the card stock and a stamped logo: the poster
// itself is drawn clean. The foil is black-and-white (silver).

export const VERTEX = `#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

export const FRAGMENT = `#version 300 es
precision highp float;

uniform sampler2D uArt;      // poster
uniform sampler2D uLogo;     // logo (alpha is used as the foil mask)
uniform float uReady;        // poster loaded
uniform float uLogoReady;    // logo loaded
uniform vec4 uPosterRect;    // poster window in card uv (x, y, w, h; y down)
uniform float uPosterRadius; // in card-width units
uniform vec4 uLogoRect;      // logo box in card uv
uniform vec4 uQuiet;         // area behind the footer text where the glitter calms down
uniform vec3 uStock;         // card stock colour (linear)
uniform vec3 uFoil;          // metal colour (linear)
uniform float uBgFoil;       // glitter strength on the card stock
uniform float uIntensity;    // glitter strength on the logo
uniform float uLogoMetal;    // how solid the logo foil is
uniform float uEdge;         // sparkle on the outer border
uniform float uGlare;
uniform float uScale;
uniform float uFrame;        // border sparkle width, in card-width units
uniform float uRadius;       // card corner radius, in card-width units
uniform vec2 uSize;
uniform float uAspect;
uniform vec2 uTilt;
uniform vec2 uLight;
uniform float uDistance;

out vec4 outColor;

const float TAU = 6.28318530718;

float hash(vec2 p) { p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
vec2 hash2(vec2 p) { return vec2(hash(p), hash(p + 17.31)); }

// Brightness of a rainbow sweep, without the colour: gives silver foil that flickers as it turns.
vec3 silver(float t) {
  t = abs(fract(t * 0.5) * 2.0 - 1.0);
  vec3 c = mix(vec3(0.1, 0.25, 1.0), vec3(0.0, 0.85, 1.0), smoothstep(0.0, 0.25, t));
  c = mix(c, vec3(0.25, 1.0, 0.2), smoothstep(0.25, 0.45, t));
  c = mix(c, vec3(1.0, 0.92, 0.05), smoothstep(0.45, 0.65, t));
  c = mix(c, vec3(1.0, 0.45, 0.05), smoothstep(0.65, 0.85, t));
  c = mix(c, vec3(0.95, 0.12, 0.3), smoothstep(0.85, 1.0, t));
  return vec3(pow(dot(c, vec3(0.299, 0.587, 0.114)), 0.8) * 1.15);
}

struct Foil { float mask; float angle; float jitter; vec2 facet; };

Foil glitter(vec2 p) {
  vec2 g = p * 72.0 * uScale;
  vec2 cell = floor(g);
  float size = mix(0.18, 0.4, hash(cell + 3.0));
  float m = smoothstep(size, size * 0.55, length(fract(g) - 0.5 - (hash2(cell) - 0.5) * 0.5)) * step(0.25, hash(cell + 5.0));
  return Foil(m, hash(cell + 7.0) * TAU, hash(cell + 9.0), (hash2(cell + 11.0) - 0.5) * 0.9);
}

vec3 sparkles(vec2 p, vec3 halfway, vec2 sweep, float awake) {
  vec2 g = p * 62.0;
  vec2 cell = floor(g);
  vec2 d = fract(g) - 0.5 - (hash2(cell) - 0.5) * 0.36;
  float spin = hash(cell + 3.0) * TAU;
  d = mat2(cos(spin), -sin(spin), sin(spin), cos(spin)) * d;
  vec2 a = abs(d);
  float hexagon = max(a.x * 0.866 + a.y * 0.5, a.y);
  float size = mix(0.22, 0.38, hash(cell + 2.0));
  float piece = smoothstep(size, size - 0.07, hexagon) * step(0.42, hash(cell + 4.0));
  vec3 facet = normalize(vec3((hash2(cell + 6.0) - 0.5) * 0.9, 1.0));
  float flash = pow(max(dot(facet, halfway), 0.0), 6.0);
  vec3 tint = silver(dot(sweep, vec2(cos(spin), sin(spin))) * 1.2 + dot(sweep, vec2(0.8, 0.6)) * 0.8 + hash(cell + 8.0) * 0.5);
  vec3 color = piece * tint * (0.3 + 1.6 * flash) * awake;
  vec2 fine = p * 210.0;
  vec2 speckCell = floor(fine);
  float speck = smoothstep(0.24, 0.0, length(fract(fine) - 0.5 - (hash2(speckCell) - 0.5) * 0.5)) * step(0.72, hash(speckCell + 1.0));
  float speckFlash = pow(max(dot(normalize(vec3((hash2(speckCell + 2.0) - 0.5) * 0.9, 1.0)), halfway), 0.0), 10.0);
  return color + vec3(1.2) * speck * speckFlash * (1.0 - piece);
}

float logoAt(vec2 uv) {
  vec2 l = (uv - uLogoRect.xy) / uLogoRect.zw;
  float inside = step(0.0, l.x) * step(l.x, 1.0) * step(0.0, l.y) * step(l.y, 1.0);
  return uLogoReady > 0.5 ? texture(uLogo, clamp(l, 0.0, 1.0)).a * inside : 0.0;
}

void main() {
  vec2 uv = vec2(gl_FragCoord.x / uSize.x, 1.0 - gl_FragCoord.y / uSize.y);
  vec2 p = vec2(uv.x, uv.y * uAspect);
  vec2 center = vec2(0.5, 0.5 * uAspect);
  vec2 q = abs(p - center) - center + uRadius;
  float outside = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float pixel = 1.0 / uSize.x;
  float alpha = clamp(0.5 - outside / pixel, 0.0, 1.0);
  if (alpha <= 0.0) { outColor = vec4(0.0); return; }

  // poster window (rounded rect), drawn clean
  vec2 pc = vec2(uPosterRect.x + uPosterRect.z * 0.5, (uPosterRect.y + uPosterRect.w * 0.5) * uAspect);
  vec2 ph = vec2(uPosterRect.z, uPosterRect.w * uAspect) * 0.5;
  vec2 pq = abs(p - pc) - ph + uPosterRadius;
  float pd = length(max(pq, 0.0)) + min(max(pq.x, pq.y), 0.0) - uPosterRadius;
  float posterMask = clamp(0.5 - pd / pixel, 0.0, 1.0);
  vec2 puv = (uv - uPosterRect.xy) / uPosterRect.zw;
  vec3 poster = uReady > 0.5 ? pow(texture(uArt, clamp(puv, 0.0, 1.0)).rgb, vec3(2.2)) : vec3(0.02);

  // lighting for the tilted card
  mat3 rx = mat3(1.0, 0.0, 0.0, 0.0, cos(uTilt.x), sin(uTilt.x), 0.0, -sin(uTilt.x), cos(uTilt.x));
  mat3 ry = mat3(cos(uTilt.y), 0.0, -sin(uTilt.y), 0.0, 1.0, 0.0, sin(uTilt.y), 0.0, cos(uTilt.y));
  mat3 turn = rx * ry;
  vec3 world = turn * vec3(p - center, 0.0);
  vec3 view = normalize(transpose(turn) * (vec3(0.0, 0.0, uDistance) - world));
  vec3 lamp = vec3((uLight - 0.5) * vec2(1.1, 1.1 * uAspect), 0.9);
  vec3 light = normalize(transpose(turn) * (lamp - world));
  vec3 halfway = normalize(light + view);
  vec2 sweep = light.xy + view.xy;
  float sheen = pow(max(halfway.z, 0.0), 10.0);
  float shine = pow(max(halfway.z, 0.0), 80.0);
  float frame = 1.0 - smoothstep(uFrame - pixel, uFrame + pixel, -outside);

  Foil f = glitter(p);
  vec2 dir = vec2(cos(f.angle), sin(f.angle));
  float phase = dot(sweep, dir) * 0.9 + dot(sweep, vec2(0.8, 0.6)) + f.jitter * 0.6;
  float glint = pow(max(dot(normalize(vec3(f.facet, 1.0)), halfway), 0.0), 24.0) * step(0.001, length(f.facet));
  vec3 foil = mix(silver(phase), vec3(1.0), 0.12) * (1.15 + 0.3 * sheen) + uFoil * glint * 1.2;
  float tilted = smoothstep(0.02, 0.21, length(sin(uTilt)));
  float awake = mix(0.2, 1.0, tilted);

  // card stock with a faint glitter, calmer behind the footer text
  vec3 stock = uStock * (0.8 + 0.6 * sheen);
  vec2 qd = max(abs(uv - (uQuiet.xy + uQuiet.zw * 0.5)) - uQuiet.zw * 0.5, 0.0);
  float quiet = 1.0 - smoothstep(0.0, 0.05, length(qd * vec2(1.0, uAspect)));
  stock = mix(stock, foil, clamp(uIntensity * uBgFoil * mix(1.0, 0.12, quiet) * f.mask * awake, 0.0, 1.0));
  // soft shadow hugging the poster so the print looks set into the card
  stock *= mix(0.35, 1.0, smoothstep(0.0, 0.035, pd));

  // logo stamped in foil on the card stock
  float logo = logoAt(uv) * (1.0 - posterMask);
  float spec = pow(max(halfway.z, 0.0), 300.0);
  vec3 wash = silver(dot(sweep, vec2(0.8, 0.6)) * 2.6 + uv.x * 3.4 + uv.y * 2.2);
  vec3 logoBase = uFoil * 0.06 + uFoil * spec * 0.7 + wash * (0.22 + 0.3 * sheen) * mix(0.6, 1.0, tilted);
  vec3 bg = mix(stock, logoBase, logo * uLogoMetal);
  bg = mix(bg, foil, clamp(uIntensity * f.mask * logo * mix(0.45, 1.0, tilted), 0.0, 1.0));
  bg += sparkles(p * 1.35 + 3.1, halfway, sweep, mix(0.4, 1.0, tilted)) * logo * 0.35;

  vec3 color = mix(bg, poster, posterMask);
  color += sparkles(p, halfway, sweep, mix(0.55, 1.0, tilted)) * uEdge * frame;
  color += uFoil * sheen * 0.12 * frame;
  // gloss: full on the card stock, light over the poster so it stays readable
  color += vec3(sheen * 0.07 + shine * 0.3) * uGlare * mix(1.0, 0.35, posterMask);
  color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));
  outColor = vec4(color * alpha, alpha);
}
`;
