import { useEffect, useRef, useState, type ReactNode } from "react";
import { FRAGMENT, VERTEX } from "./holoShader";
import "./HoloPosterCard.css";

// A trading-card style frame around an event poster, rendered with WebGL2: the poster sits clean
// inside a dark card, the card stock has a faint black-and-white glitter, and a logo is stamped in
// foil in the footer strip. The card tilts toward the pointer and drifts gently when idle.
// Without WebGL2 (or before the shader is ready) the same frame is shown with a plain <img>.

type Props = {
  image: string;
  logo: string;
  alt?: string;
  /** Footer content (title, meta), laid over the left part of the footer strip. */
  children?: ReactNode;
  /** Max card width in px; the card shrinks to its container below this. */
  maxWidth?: number;
};

const PERSPECTIVE = 1100;
const TILT_MAX = 12;
const HOVER_SCALE = 1.03;
// proportions of the card, relative to its width
const BORDER = 0.037;
const FOOTER = 0.25;
const POSTER_RADIUS = 0.026;
const CARD_RADIUS = 16;
const LOGO_HEIGHT = 0.72; // of the footer strip
// look
const FOIL = { stock: "#0e0e0e", metal: "#e2e6ec", bgFoil: 0.08, intensity: 0.5, logoMetal: 0.92, edge: 0.35, glare: 0.35, scale: 1.5, frame: 0.035 };

const toLinear = (hex: string): [number, number, number] =>
  [1, 3, 5].map((i) => Math.pow(parseInt(hex.slice(i, i + 2), 16) / 255, 2.2)) as [number, number, number];

const compile = (gl: WebGL2RenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
};

export default function HoloPosterCard({ image, logo, alt = "", children, maxWidth = 380 }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const rotorRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [posterRatio, setPosterRatio] = useState(0.707);
  const [ready, setReady] = useState(false);
  const ratioRef = useRef(posterRatio);
  ratioRef.current = posterRatio;

  useEffect(() => {
    const root = rootRef.current;
    const rotor = rotorRef.current;
    const canvas = canvasRef.current;
    if (!root || !rotor || !canvas) return;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return; // plain <img> fallback stays visible

    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    if (!vs || !fs) return;
    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.bindAttribLocation(program, 0, "position");
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const U: Record<string, WebGLUniformLocation | null> = {};
    for (const name of ["uArt", "uLogo", "uReady", "uLogoReady", "uPosterRect", "uPosterRadius", "uLogoRect", "uQuiet", "uStock", "uFoil",
      "uBgFoil", "uIntensity", "uLogoMetal", "uEdge", "uGlare", "uScale", "uFrame", "uRadius", "uSize", "uAspect", "uTilt", "uLight", "uDistance"])
      U[name] = gl.getUniformLocation(program, name);

    const makeTexture = () => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
      return t;
    };
    const artTex = makeTexture();
    const logoTex = makeTexture();
    let artReady = false;
    let logoReady = false;
    let logoRatio = 1;
    let alive = true;
    const stock = toLinear(FOIL.stock);
    const metal = toLinear(FOIL.metal);

    const state = { tiltX: 0, tiltY: 0, vx: 0, vy: 0, lightX: 0.36, lightY: 0.26, lvx: 0, lvy: 0, lift: 1, liftV: 0, clock: Math.random() * 40 };
    const pointer = { x: 0.5, y: 0.5, inside: false };
    let raf = 0;
    let last = 0;
    let calm = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      if (!w || !h || !cw || !ch) return;
      const border = cw * BORDER;
      const footer = cw * FOOTER;
      const pw = cw - border * 2;
      const ph = pw / ratioRef.current;
      const lh = footer * LOGO_HEIGHT;
      const lw = lh * logoRatio;

      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, artTex);
      gl.uniform1i(U.uArt, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, logoTex);
      gl.uniform1i(U.uLogo, 1);
      gl.uniform1f(U.uReady, artReady ? 1 : 0);
      gl.uniform1f(U.uLogoReady, logoReady ? 1 : 0);
      gl.uniform4f(U.uPosterRect, border / cw, border / ch, pw / cw, ph / ch);
      gl.uniform1f(U.uPosterRadius, POSTER_RADIUS);
      gl.uniform4f(U.uLogoRect, (cw - border - 6 - lw) / cw, (ch - footer / 2 - border / 2 - lh / 2) / ch, lw / cw, lh / ch);
      gl.uniform4f(U.uQuiet, (border + 4) / cw, (border + ph + 10) / ch, 0.55, Math.max(0, footer - 26) / ch);
      gl.uniform3f(U.uStock, ...stock);
      gl.uniform3f(U.uFoil, ...metal);
      gl.uniform1f(U.uBgFoil, FOIL.bgFoil);
      gl.uniform1f(U.uIntensity, FOIL.intensity);
      gl.uniform1f(U.uLogoMetal, FOIL.logoMetal);
      gl.uniform1f(U.uEdge, FOIL.edge);
      gl.uniform1f(U.uGlare, FOIL.glare);
      gl.uniform1f(U.uScale, FOIL.scale);
      gl.uniform1f(U.uFrame, FOIL.frame);
      gl.uniform1f(U.uRadius, CARD_RADIUS / cw);
      gl.uniform2f(U.uSize, w, h);
      gl.uniform1f(U.uAspect, h / w);
      gl.uniform2f(U.uTilt, (state.tiltX * Math.PI) / 180, (state.tiltY * Math.PI) / 180);
      gl.uniform2f(U.uLight, state.lightX, state.lightY);
      gl.uniform1f(U.uDistance, PERSPECTIVE / cw);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const spring = (value: number, velocity: number, target: number, stiffness: number, damping: number, dt: number) => {
      const next = velocity + ((target - value) * stiffness - velocity * damping) * dt;
      return [value + next * dt, next];
    };

    const tick = (now: number) => {
      raf = 0;
      if (!alive) return;
      const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000));
      last = now;
      let tx = 0, ty = 0, lx = 0.36, ly = 0.26, lift = 1;
      const drifting = !reduce && !pointer.inside;
      if (pointer.inside && !reduce) {
        tx = (0.5 - pointer.y) * 2 * TILT_MAX;
        ty = (pointer.x - 0.5) * 2 * TILT_MAX;
        lx = pointer.x;
        ly = pointer.y;
        lift = HOVER_SCALE;
      } else if (drifting) {
        state.clock += dt;
        const t = state.clock;
        tx = Math.sin(t * 0.7) * TILT_MAX * 0.28;
        ty = Math.sin(t * 0.53 + 1.2) * TILT_MAX * 0.4;
        lx = 0.5 + Math.sin(t * 0.41) * 0.42;
        ly = 0.38 + Math.sin(t * 0.33 + 0.6) * 0.3;
      }
      const steps = Math.ceil(dt / (1 / 240));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        [state.tiltX, state.vx] = spring(state.tiltX, state.vx, tx, 150, 16, h);
        [state.tiltY, state.vy] = spring(state.tiltY, state.vy, ty, 150, 16, h);
        [state.lightX, state.lvx] = spring(state.lightX, state.lvx, lx, 220, 30, h);
        [state.lightY, state.lvy] = spring(state.lightY, state.lvy, ly, 220, 30, h);
        [state.lift, state.liftV] = spring(state.lift, state.liftV, lift, 320, 30, h);
      }
      rotor.style.transform = `perspective(${PERSPECTIVE}px) scale(${state.lift}) rotateX(${state.tiltX}deg) rotateY(${state.tiltY}deg)`;
      if (shadowRef.current) {
        shadowRef.current.style.transform = `translate(${-state.tiltY * 0.7}px, ${state.tiltX * 0.7}px) scale(${0.9 + (state.lift - 1) * 1.5})`;
      }
      draw();
      const motion = Math.abs(state.vx) + Math.abs(state.vy) + Math.abs(state.liftV) * 40 +
        (Math.abs(state.lvx) + Math.abs(state.lvy)) * 60 + Math.abs(state.tiltX - tx) + Math.abs(state.tiltY - ty);
      calm = motion > 0.02 ? 0 : calm + dt;
      if (!drifting && calm > 0.3) return;
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (raf || !alive) return;
      calm = 0;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const load = (src: string, texture: WebGLTexture | null, done: (img: HTMLImageElement) => void) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => {
        if (!alive) return;
        try {
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          gl.generateMipmap(gl.TEXTURE_2D);
          done(img);
          draw();
          wake();
        } catch {
          /* keep the <img> fallback */
        }
      };
      img.src = src;
    };
    load(image, artTex, () => { artReady = true; setReady(true); });
    load(logo, logoTex, (img) => { logoReady = true; logoRatio = img.naturalWidth / img.naturalHeight; });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      draw();
      wake();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const track = (e: PointerEvent) => {
      if (e.pointerType === "touch" && e.type === "pointermove" && !e.buttons) return;
      const rect = root.getBoundingClientRect();
      pointer.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      pointer.y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      pointer.inside = true;
      wake();
    };
    const leave = () => {
      pointer.inside = false;
      wake();
    };
    root.addEventListener("pointerenter", track);
    root.addEventListener("pointermove", track);
    root.addEventListener("pointerdown", track);
    root.addEventListener("pointerleave", leave);
    root.addEventListener("pointercancel", leave);
    resize();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      root.removeEventListener("pointerenter", track);
      root.removeEventListener("pointermove", track);
      root.removeEventListener("pointerdown", track);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("pointercancel", leave);
      gl.deleteTexture(artTex);
      gl.deleteTexture(logoTex);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      // browsers cap live WebGL contexts, so give this one back when the popup closes
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [image, logo]);

  return (
    <div
      ref={rootRef}
      className="holo-poster-card"
      role="img"
      aria-label={alt || undefined}
      data-ready={ready ? "" : undefined}
      style={{
        // card height follows the poster: border + poster + border + footer
        ["--hpc-max" as string]: `${maxWidth}px`,
        ["--hpc-ratio" as string]: 1 / (2 * BORDER + (1 - 2 * BORDER) / posterRatio + FOOTER),
        ["--hpc-border" as string]: `${BORDER * 100}cqw`,
        ["--hpc-footer" as string]: `${FOOTER * 100}cqw`,
        ["--hpc-radius" as string]: `${CARD_RADIUS}px`,
      }}
    >
      <span ref={shadowRef} className="holo-poster-card__shadow" aria-hidden="true" />
      <div ref={rotorRef} className="holo-poster-card__rotor">
        <div className="holo-poster-card__face">
          <img
            className="holo-poster-card__fallback"
            src={image}
            alt=""
            draggable={false}
            onLoad={(e) => {
              const img = e.currentTarget;
              if (img.naturalWidth && img.naturalHeight) setPosterRatio(img.naturalWidth / img.naturalHeight);
            }}
          />
          <canvas ref={canvasRef} />
          <div className="holo-poster-card__footer">{children}</div>
        </div>
      </div>
    </div>
  );
}
