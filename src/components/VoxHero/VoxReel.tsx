import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { paperClip } from "./letterStyles";
import "./VoxReel.css";

gsap.registerPlugin(ScrollTrigger);

// Second screen of the homepage. A small taped-up film card sits between LIGHTS and CAMERA;
// scrolling grows it to full screen while the two words slide apart, then ACTION! lands on top.

const ACTION = [
  { ch: "A", bg: "#ffd21f", ink: "#15130f", font: "'Marathon'", r: -5 },
  { ch: "C", bg: "#f4efe2", ink: "#e5392b", font: "'Bangers'", r: 4 },
  { ch: "T", bg: "#e5392b", ink: "#fff8ea", font: "'Marathon'", r: -2 },
  { ch: "I", bg: "#15130f", ink: "#ffd21f", font: "'Marathon'", r: 0 },
  { ch: "O", bg: "#2457d6", ink: "#fff8ea", font: "'Marathon'", r: -4 },
  { ch: "N", bg: "#f4efe2", ink: "#15130f", font: "'Bangers'", r: 3 },
  { ch: "!", bg: "#ffd21f", ink: "#e5392b", font: "'Bangers'", r: 8 },
];

// the card's starting size as a fraction of the screen, matching .vox-reel__frame in the CSS
const startScale = () => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = Math.min(380, vw * 0.62);
  return { x: w / vw, y: Math.min(w * 1.3, vh * 0.58) / vh };
};

export default function VoxReel() {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const clips = useMemo(() => ({ left: paperClip(true), right: paperClip(true), letters: ACTION.map(() => paperClip()) }), []);

  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = gsap.utils.selector(root);

    const ctx = gsap.context(() => {
      // the film only runs while this section is on screen
      ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (self.isActive && !reduced ? video.play().catch(() => {}) : video.pause()),
      });

      if (reduced) {
        gsap.set(q(".vox-reel__words, .vox-reel__frame"), { opacity: 0 });
        gsap.set(q(".vox-reel__shade, .vox-reel__copy"), { opacity: 1 });
        return;
      }

      // grow the card with transforms only (no clip-path), undoing the stretch on the footage inside
      const media = q(".vox-reel__media")[0] as HTMLElement;
      const grow = { p: 0 };
      let from = startScale();
      const applyGrow = () => {
        const sx = from.x + (1 - from.x) * grow.p;
        const sy = from.y + (1 - from.y) * grow.p;
        const zoom = 1.35 - 0.35 * grow.p;
        media.style.transform = `scale(${sx}, ${sy})`;
        video.style.transform = `scale(${zoom / sx}, ${zoom / sy})`;
      };
      applyGrow();

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            // the page scroll is already smoothed, so follow it closely instead of trailing behind
            scrub: 0.2,
            invalidateOnRefresh: true,
            onRefresh: () => {
              from = startScale();
              applyGrow();
            },
          },
        })
        .to(grow, { p: 1, duration: 0.65, ease: "power1.inOut", onUpdate: applyGrow }, 0)
        .to(q(".vox-reel__frame"), { opacity: 0, scale: 1.25, duration: 0.14 }, 0)
        .to(q(".vox-reel__word--l"), { x: () => -window.innerWidth * 0.42, rotate: -8, duration: 0.6 }, 0)
        .to(q(".vox-reel__word--r"), { x: () => window.innerWidth * 0.42, rotate: 8, duration: 0.6 }, 0)
        .to(q(".vox-reel__words"), { opacity: 0, duration: 0.18 }, 0.45)
        .to(q(".vox-reel__shade"), { opacity: 1, duration: 0.25 }, 0.58)
        .to(q(".vox-reel__copy"), { opacity: 1, duration: 0.01 }, 0.64)
        // ACTION! slaps down one cut-out letter at a time
        .fromTo(
          q(".vox-reel__letter"),
          { opacity: 0, scale: 1.6, rotate: 14 },
          { opacity: 1, scale: 1, rotate: 0, duration: 0.05, stagger: 0.025, ease: "back.out(2.4)" },
          0.66,
        )
        .fromTo(q(".vox-reel__kicker"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.1, ease: "power2.out" }, 0.84)
        .to({}, { duration: 0.1 });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="vox-reel" aria-label="VITSION on screen">
      <div className="vox-reel__sticky">
        <div className="vox-reel__media">
          <video ref={videoRef} loop muted playsInline preload="metadata" poster="/Home/vox/reel-poster.webp" aria-hidden="true">
            <source src="/Home/vox/reel.mp4" type="video/mp4" />
          </video>
          <div className="vox-reel__shade" aria-hidden="true" />
        </div>

        {/* tape holding the small card to the page; it peels away as the card grows */}
        <div className="vox-reel__frame" aria-hidden="true">
          <i className="vox-reel__tape vox-reel__tape--tl" />
          <i className="vox-reel__tape vox-reel__tape--br" />
        </div>

        <div className="vox-reel__words" aria-hidden="true">
          <span className="vox-reel__word vox-reel__word--l" style={{ clipPath: clips.left }}>Lights,</span>
          <span className="vox-reel__word vox-reel__word--r" style={{ clipPath: clips.right }}>Camera,</span>
        </div>

        <div className="vox-reel__copy">
          <p className="vox-reel__action" aria-label="Action!">
            {ACTION.map((l, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="vox-reel__letter"
                style={{ background: l.bg, color: l.ink, fontFamily: `${l.font}, 'Bebas Neue', sans-serif`, clipPath: clips.letters[i], ["--r" as string]: `${l.r}deg` }}
              >
                <b>{l.ch}</b>
              </span>
            ))}
          </p>
          <p className="vox-reel__kicker">VITSION Movie Makers · VIT Chennai</p>
        </div>
      </div>
    </section>
  );
}
