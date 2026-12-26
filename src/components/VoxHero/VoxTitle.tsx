import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { randomStyle, type LetterStyle } from "./letterStyles";

// A word (VITSION by default) as ransom-note cut-outs. Each letter keeps swapping to a new look
// (stop-motion style); hovering a letter (or tapping it on touch screens) holds it still.

// slot width per letter, as a fraction of the letter height, so swaps never shift the word
const WIDTHS: Record<string, number> = {
  V: 0.8, I: 0.46, T: 0.74, S: 0.72, O: 0.84, N: 0.82, C: 0.76, H: 0.82, E: 0.7, A: 0.84,
  U: 0.8, P: 0.74, M: 0.96, G: 0.82, L: 0.66, F: 0.68, B: 0.76, R: 0.78, D: 0.8, W: 1.02, "'": 0.3,
};

// letters wait while the page is moving, so a swap never costs a frame of scrolling
let lastScroll = -1000;
if (typeof window !== "undefined") window.addEventListener("scroll", () => (lastScroll = performance.now()), { passive: true });
const scrolling = () => performance.now() - lastScroll < 180;

const firstStyles = (word: string[]) => {
  const out: LetterStyle[] = [];
  word.forEach((letter, i) => out.push(randomStyle(letter, { papers: out[i - 1] ? [out[i - 1].paper.name] : [] })));
  return out;
};

function Tile({ letter, style, delay }: { letter: string; style: LetterStyle; delay: number }) {
  // a lowercase l reads as an I, so L always stays a capital
  const glyph = style.lower && letter !== "L" ? letter.toLowerCase() : letter;
  const ink: CSSProperties = { color: style.ink };
  if (style.effect === "misregister") ink.textShadow = `0.045em 0.03em 0 rgba(229,57,43,.85), -0.03em -0.02em 0 rgba(36,87,214,.7)`;
  if (style.effect === "outline") {
    ink.color = "transparent";
    ink.WebkitTextStroke = `0.035em ${style.ink}`;
  }
  if (style.effect === "shadow") ink.textShadow = `0.05em 0.05em 0 ${style.paper.light ? "#141210" : "#e5392b"}`;
  if (style.effect === "photo") {
    ink.color = "transparent";
    ink.backgroundImage = `url("${style.photo}")`;
    ink.backgroundSize = "cover";
    ink.backgroundPosition = "center";
    ink.WebkitBackgroundClip = "text";
    ink.backgroundClip = "text";
    ink.filter = "grayscale(1) contrast(1.7) brightness(.95)";
    ink.WebkitTextStroke = `0.012em ${style.ink}`;
  }
  if (style.effect === "halftone") {
    ink.color = "transparent";
    ink.backgroundImage = `radial-gradient(circle, ${style.ink} 42%, transparent 46%)`;
    ink.backgroundSize = "0.07em 0.07em";
    ink.WebkitBackgroundClip = "text";
    ink.backgroundClip = "text";
  }
  if (style.paper.name === "sticker") {
    ink.WebkitTextStroke = ink.WebkitTextStroke ?? "0.025em #141210";
    ink.paintOrder = "stroke fill";
  }

  return (
    <span
      className="vox-tile"
      style={{
        ["--r" as string]: `${style.rotate}deg`,
        ["--y" as string]: `${style.shiftY}%`,
        animationDelay: `${style.boilDelay}s`,
      }}
    >
      <span className={`vox-slap${delay > 0 ? " is-first" : ""}`} style={{ animationDelay: `${delay}s` }}>
      <span
        className={`vox-paper${style.paper.name === "sticker" ? " is-sticker" : ""}`}
        style={{ background: style.paper.bg, clipPath: style.paper.name === "sticker" ? undefined : style.clip }}
      >
        <span
          className="vox-glyph"
          style={{
            ...ink,
            fontFamily: `${style.font}, 'Bebas Neue', sans-serif`,
            fontWeight: style.weight,
            fontStyle: style.italic ? "italic" : "normal",
            fontSize: `${style.size}em`,
          }}
        >
          {glyph}
        </span>
      </span>
      {style.tape && <span className="vox-tape" style={{ transform: `translateX(-50%) rotate(${style.tapeAngle}deg)` }} />}
      </span>
    </span>
  );
}

type Props = {
  /** the word to spell; spaces become gaps (the heading can wrap there) */
  text?: string;
  /** when the letters appear; leave out to have them slap in once the word scrolls into view */
  entered?: boolean;
  as?: "h1" | "h2" | "h3" | "span";
  className?: string;
  /** keep the letters still, and only restyle them while the pointer is over the word */
  hoverOnly?: boolean;
};

export default function VoxTitle({ text = "VITSION", entered, as: Tag = "h1", className = "", hoverOnly = false }: Props) {
  const word = useMemo(() => text.toUpperCase().split(""), [text]);
  const [styles, setStyles] = useState<LetterStyle[]>(() => firstStyles(word));
  const [held, setHeld] = useState<boolean[]>(() => word.map(() => false));
  const heldRef = useRef(held);
  heldRef.current = held;
  // the first set of letters slaps in one after another; later swaps land instantly
  const firstIds = useRef(new Set(styles.map((s) => s.id)));
  const rootRef = useRef<HTMLElement>(null);
  const visible = useRef(true);
  const [seen, setSeen] = useState(false);
  const shown = entered ?? seen;
  const [hovered, setHovered] = useState(false);
  const live = !hoverOnly || hovered;

  // only swap while on screen; and, with no `entered` given, start when first scrolled into view
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        // off screen: also freeze the letters' jitter animation (CSS reads data-off)
        if (e.isIntersecting) delete el.dataset.off;
        else el.dataset.off = "1";
        if (e.isIntersecting) setSeen(true);
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!shown || !live) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    let alive = true;

    const swap = (i: number) => {
      if (!alive) return;
      // a parent can put a word to sleep with .vox-dormant (e.g. wheel names facing away)
      if (!heldRef.current[i] && !document.hidden && !scrolling() && visible.current && !rootRef.current?.closest(".vox-dormant")) {
        setStyles((prev) => {
          const next = prev.slice();
          next[i] = randomStyle(word[i], {
            papers: [prev[i].paper.name, prev[i - 1]?.paper.name, prev[i + 1]?.paper.name].filter(Boolean) as string[],
            fonts: [prev[i].font],
          });
          return next;
        });
      }
      // each letter on its own rhythm, so the word never changes all at once
      timers[i] = window.setTimeout(() => swap(i), 700 + Math.random() * 1500);
    };
    word.forEach((ch, i) => {
      if (ch !== " ") timers[i] = window.setTimeout(() => swap(i), hoverOnly ? 60 + i * 70 : 1400 + i * 160 + Math.random() * 900);
    });
    return () => {
      alive = false;
      timers.forEach((t) => clearTimeout(t));
    };
  }, [shown, word, live, hoverOnly]);

  const setHold = (i: number, value: boolean) =>
    setHeld((prev) => (prev[i] === value ? prev : prev.map((v, j) => (j === i ? value : v))));

  // group the slots per word so a long heading wraps between words
  const groups: number[][] = [[]];
  word.forEach((ch, i) => (ch === " " ? groups.push([]) : groups[groups.length - 1].push(i)));
  const mid = (word.length - 1) / 2;

  return (
    <Tag
      ref={rootRef as never}
      className={`vox-title${shown ? " is-entered" : ""}${groups.length > 1 ? " is-multi" : ""}${live ? "" : " is-still"} ${className}`}
      aria-label={text}
      onPointerEnter={hoverOnly ? () => setHovered(true) : undefined}
      onPointerLeave={hoverOnly ? () => setHovered(false) : undefined}
    >
      {groups.map((g, gi) => (
        <span key={gi} className="vox-word" aria-hidden="true">
          {g.map((i) => {
            const letter = word[i];
            return (
              <span
                key={i}
                className={`vox-slot${held[i] ? " is-held" : ""}`}
                style={{ ["--w" as string]: WIDTHS[letter] ?? 0.78, zIndex: held[i] ? 40 : 30 - Math.round(Math.abs(mid - i)) }}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHold(i, true)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setHold(i, false)}
                onClick={(e) => {
                  // touch screens have no hover: a tap pins / unpins the letter
                  if ((e.nativeEvent as PointerEvent).pointerType !== "mouse") setHold(i, !heldRef.current[i]);
                }}
              >
                <span className="vox-lift">
                  {/* always mounted (hidden by CSS until .is-entered), so scrolling to a heading costs no layout */}
                  <Tile key={styles[i].id} letter={letter} style={styles[i]} delay={firstIds.current.has(styles[i].id) ? 0.5 + i * 0.07 : 0} />
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
