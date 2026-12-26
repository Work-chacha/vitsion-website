import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import VoxTitle from "./VoxTitle";
import { paperClip } from "./letterStyles";
import "./VoxHero.css";

// Homepage hero in a Vox-explainer collage style: layered cut paper, duotone halftone photos,
// event posters pasted up on white paper and ransom-note letters, with a little parallax that follows the cursor.

// Event posters. The wall behind the title uses all of them as halftone prints; four are pinned on top in full colour.
const WALL = Array.from({ length: 17 }, (_, i) => `/Home/vox-wall/poster-${String(i + 1).padStart(2, "0")}.webp`);
const WALL_TINTS = ["#f4f0e6", "#f4f0e6", "#ffd21f", "#f4f0e6", "#e5392b", "#f4f0e6", "#2457d6", "#f4f0e6", "#d9d3c4"];
// cells in a loose 8 x 3 grid (desktop) / 4 x 5 (phone); each poster is a little bigger than its cell so they overlap
const WALL_CELLS = 24;

const wallEntry = (i: number) => {
  const col = i % 8;
  const row = Math.floor(i / 8);
  const side = col < 4 ? -1 : 1;
  const far = 35 + Math.random() * 35;
  let fx = `${side * far}vw`;
  let fy = `${(Math.random() - 0.5) * 20}vh`;
  if (row === 0 && Math.random() < 0.7) { fx = `${(Math.random() - 0.5) * 20}vw`; fy = `${-(60 + Math.random() * 40)}vh`; }
  if (row === 2 && Math.random() < 0.7) { fx = `${(Math.random() - 0.5) * 20}vw`; fy = `${60 + Math.random() * 40}vh`; }
  return { fx, fy, fr: (Math.random() - 0.5) * 50, delay: +(Math.random() * 0.4).toFixed(2) };
};

type Pinned = { src: string; className: string; depth: number; rotate: number; tape?: boolean };

const PINNED: Pinned[] = [
  { src: "/Home/vox-wall/poster-14.webp", className: "vox-pin--a", depth: 16, rotate: -6, tape: true },
  { src: "/Home/vox-wall/poster-09.webp", className: "vox-pin--b", depth: 10, rotate: 5, tape: true },
  { src: "/Home/vox-wall/poster-10.webp", className: "vox-pin--c", depth: 22, rotate: 7, tape: true },
  { src: "/Home/vox-wall/poster-15.webp", className: "vox-pin--d", depth: 12, rotate: -4 },
];

export default function VoxHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);
  const [settled, setSettled] = useState(false);
  const art = useMemo(
    () => ({
      band: paperClip(true),
      news: paperClip(true),
      note: paperClip(true),
      pins: PINNED.map(() => paperClip(Math.random() < 0.5)),
      wall: Array.from({ length: WALL_CELLS }, (_, i) => ({
        src: WALL[(i * 7) % WALL.length],
        tint: WALL_TINTS[(i * 5) % WALL_TINTS.length],
        rotate: (Math.random() - 0.5) * 12,
        dx: (Math.random() - 0.5) * 34,
        dy: (Math.random() - 0.5) * 26,
        z: Math.floor(Math.random() * 4),
        clip: paperClip(Math.random() < 0.55),
        // entrance: top row drops from above, bottom row rises from below, the middle row slides in from the sides
        ...wallEntry(i),
      })),
    }),
    [],
  );

  // everything slides into place once the page has painted
  useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), 80);
    const done = window.setTimeout(() => setSettled(true), 2600);
    return () => {
      clearTimeout(t);
      clearTimeout(done);
    };
  }, []);

  // parallax: layers drift with the pointer at different depths
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    const tick = () => {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      el.style.setProperty("--px", cur.x.toFixed(4));
      el.style.setProperty("--py", cur.y.toFixed(4));
      raf = Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => {
      target.x = 0;
      target.y = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const depth = (d: number) => ({ ["--d" as string]: d }) as CSSProperties;

  return (
    <section ref={sectionRef} className={`vox-hero${entered ? " is-entered" : ""}${settled ? " is-settled" : ""}`}>
      {/* 1. the wall: every event poster pasted up as a halftone print on white paper */}
      <div className="vox-layer vox-wall" style={depth(4)} aria-hidden="true">
        {art.wall.map((w, i) => (
          <div
            key={i}
            className="vox-wall__item"
            style={{
              zIndex: w.z,
              transform: `translate(${w.dx}%, ${w.dy}%) rotate(${w.rotate}deg)`,
              animationDelay: `${w.delay}s`,
              ["--fx" as string]: w.fx,
              ["--fy" as string]: w.fy,
              ["--fr" as string]: `${w.fr}deg`,
            }}
          >
            <div className="vox-wall__paper" style={{ background: w.tint, clipPath: w.clip }}>
              <img src={w.src} alt="" decoding="async" draggable={false} />
            </div>
          </div>
        ))}
      </div>
      <div className="vox-wash" aria-hidden="true" />

      {/* 2. four posters pinned on top in full colour */}
      {PINNED.map((c, i) => (
        <div key={c.src} className={`vox-layer vox-pin ${c.className}`} style={depth(c.depth)} aria-hidden="true">
          <div className="vox-pin__rot" style={{ transform: `rotate(${c.rotate}deg)`, animationDelay: `${0.45 + i * 0.1}s` }}>
            <div className="vox-pin__paper" style={{ clipPath: art.pins[i] }}>
              <img src={c.src} alt="" decoding="async" draggable={false} />
            </div>
            {c.tape && <span className="vox-tape vox-tape--cut" />}
          </div>
        </div>
      ))}

      {/* 4. the title on its torn paper bands */}
      <div className="vox-stage">
        <div className="vox-layer vox-band-wrap" style={depth(6)} aria-hidden="true">
          <div className="vox-news" style={{ clipPath: art.news }} />
          <div className="vox-band" style={{ clipPath: art.band }} />
        </div>

        <div className="vox-layer vox-title-wrap" style={depth(3)}>
          <VoxTitle entered={entered} />
        </div>

        <div className="vox-layer vox-under" style={depth(10)}>
          <p className="vox-label">MOVIE MAKERS</p>
          <div className="vox-note-wrap">
            <p className="vox-note" style={{ clipPath: art.note }}>
              VITSION Movie Makers Club is VIT Chennai&apos;s official filmmaking community, uniting students to create films
              through storytelling, workshops, collaboration, and campus cinema culture.
            </p>
            <span className="vox-tape vox-tape--note" />
          </div>
        </div>
      </div>

      {/* 5. paper grain over everything */}
      <div className="vox-grain" aria-hidden="true" />

    </section>
  );
}
