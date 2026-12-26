import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import VoxTitle from "@/components/VoxHero/VoxTitle";

// A half-visible wheel against one edge of the screen (layout 2 of the Events page, and the
// Gallery). Frames ride the rim, their names ride a wider ring through the free space beside it.
// Clicking a frame or name turns it to the front: the names' letters fly off to random screen
// edges, then the page's panel flies into the free space piece by piece (anything marked .wfly,
// plus event write-ups). Clicking another frame while one is open swaps the panel; × or Esc
// closes it. The wheel can be dragged round (with a flick it coasts), and page scrolling turns it.
// Styles live in src/pages/Events/vox/eventsVox.css (.wsec / .wheel / .wpanel).

export type WheelItem = { title: string; thumb: string };
export type WheelApi = { select: (i: number) => void; close: () => void; count: number };
type VoxWheelProps = {
  items: WheelItem[];
  side: "left" | "right";
  reel: number;
  label?: string;
  shape?: "portrait" | "landscape";
  /** the names' letters keep changing style (events); off: plain still cut-out letters */
  liveNames?: boolean;
  hint?: string;
  bodyClass?: string;
  renderPanel: (index: number, api: WheelApi) => ReactNode;
  id?: string;
};

const MIN_SLOTS = 8;
const DEG_PER_SEC = 7;
const SCROLL_DEG_PER_PX = 0.09; // page scroll → wheel turn
type Phase = "closed" | "leaving" | "opening" | "open" | "closing" | "returning";

// Send an element (via --sx/--sy/--sr or --fx/--fy/--fr) to just past a random edge of the screen.
function edgeTarget(el: HTMLElement, mode: 0 | 1) {
  const r = el.getBoundingClientRect();
  const W = window.innerWidth;
  const H = window.innerHeight;
  const edge = Math.floor(Math.random() * 4);
  const spread = (n: number) => (Math.random() - 0.5) * n;
  let x = spread(W * 0.6);
  let y = spread(H * 0.6);
  if (edge === 0) x = -r.right - 60; // off the left
  if (edge === 1) x = W - r.left + 60; // off the right
  if (edge === 2) y = -r.bottom - 60; // off the top
  if (edge === 3) y = H - r.top + 60; // off the bottom
  const rot = `${Math.round(spread(140))}deg`;
  const [px, py, pr] = mode === 0 ? ["--sx", "--sy", "--sr"] : ["--fx", "--fy", "--fr"];
  el.style.setProperty(px, `${Math.round(x)}px`);
  el.style.setProperty(py, `${Math.round(y)}px`);
  el.style.setProperty(pr, rot);
  if (mode === 1) el.style.setProperty("--fs", "1");
}
function fadeOnly(el: HTMLElement) {
  el.style.setProperty("--fx", "0px");
  el.style.setProperty("--fy", "0px");
  el.style.setProperty("--fr", "0deg");
  el.style.setProperty("--fs", "0.9");
}
function scatter(list?: NodeListOf<HTMLElement>) {
  list?.forEach((l) => {
    edgeTarget(l, 0);
    // the names sit on a turned ring: turn the screen-space target into the name's own frame
    const name = l.closest<HTMLElement>(".wheel__name");
    if (!name) return;
    const m = new DOMMatrix(getComputedStyle(name).transform);
    const th = -Math.atan2(m.b, m.a);
    const x = parseFloat(l.style.getPropertyValue("--sx"));
    const y = parseFloat(l.style.getPropertyValue("--sy"));
    l.style.setProperty("--sx", `${Math.round(x * Math.cos(th) - y * Math.sin(th))}px`);
    l.style.setProperty("--sy", `${Math.round(x * Math.sin(th) + y * Math.cos(th))}px`);
  });
}


// still cut-out letters (one .vox-slot per letter so they can still scatter)
function StaticName({ text }: { text: string }) {
  return (
    <span className="wname wname--static" aria-label={text}>
      {Array.from(text).map((ch, i) =>
        ch === " " ? <span key={i} className="wname__gap" /> : <span key={i} className="vox-slot">{ch}</span>,
      )}
    </span>
  );
}

export default function VoxWheel({
  items,
  side,
  reel,
  label,
  shape = "portrait",
  liveNames = false,
  hint = "Click a poster or a name to open it. Drag the wheel to spin it.",
  bodyClass = "",
  renderPanel,
  id,
}: VoxWheelProps) {
  const wheelRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const angle = useRef(reel * 37); // start each wheel at a different spot
  const target = useRef<number | null>(null);
  const paused = useRef(false);
  const onScreen = useRef(false);
  const velocity = useRef(0); // deg/s left over from a drag flick
  const justDragged = useRef(false);
  const timers = useRef<number[]>([]);
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [phase, setPhaseState] = useState<Phase>("closed");
  const phaseRef = useRef<Phase>("closed");
  const setPhase = (p: Phase) => {
    phaseRef.current = p;
    setPhaseState(p);
  };
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const front = side === "left" ? 0 : 180; // where the "active" slot points: toward the free space
  // short lists appear more than once so the visible half of the wheel stays full
  const copies = Math.max(1, Math.ceil(MIN_SLOTS / items.length));
  const count = items.length * copies;
  const slots = Array.from({ length: count }, (_, k) => ({ k, ev: k % items.length, a: (360 / count) * k }));
  // crowded wheels get smaller frames so neighbours don't overlap
  const frame = Math.min(0.4, (shape === "landscape" ? 3.9 : 4.7) / count);

  // Spin with requestAnimationFrame so we always know the angle (needed to turn an event to the front).
  useEffect(() => {
    const el = wheelRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const posters = Array.from(el.querySelectorAll<HTMLElement>(".wheel__poster"));
    const names = Array.from(el.querySelectorAll<HTMLElement>(".wheel__name"));
    const track = el.querySelector<HTMLElement>(".wheel__track");
    const step0 = 360 / posters.length;
    let R = el.offsetWidth / 2;
    const ro = new ResizeObserver(() => (R = el.offsetWidth / 2));
    ro.observe(el);
    const awake: boolean[] = names.map(() => true);
    let lastA = NaN;
    // Move each poster and name directly (transform only), instead of updating a CSS variable that
    // every descendant would have to recalculate.
    const place = (a: number) => {
      if (a === lastA) return;
      lastA = a;
      if (track) track.style.transform = `rotate(${a}deg)`;
      posters.forEach((p, k) => {
        const t = k * step0 + a;
        p.style.transform = `rotate(${t}deg) translateX(${R * 0.84}px) rotate(${-t}deg) rotate(-3deg)`;
      });
      names.forEach((n, k) => {
        const t = k * step0 + a;
        const c = Math.cos(((t - front) * Math.PI) / 180);
        n.style.transform =
          side === "left"
            ? `rotate(${t}deg) translateX(${R * 1.22}px) translateY(-50%)`
            : `rotate(${t}deg) translateX(${R * 1.22}px) rotate(180deg) translateX(-100%) translateY(-50%)`;
        n.style.opacity = String(Math.max(0, Math.min(1, c * 2.4 - 1.2)));
        // names facing away stop restyling their letters
        const on = c > 0.35;
        if (on !== awake[k]) {
          awake[k] = on;
          n.classList.toggle("vox-dormant", !on);
        }
      });
    };
    const io = new IntersectionObserver(([e]) => (onScreen.current = e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);

    // drag to turn: follow the pointer's angle round the wheel's centre
    let dragging = false;
    let down: { x: number; y: number; a: number; p: number; t: number; id: number } | null = null;
    let lastMove = { p: 0, t: 0 };
    const pointerAngle = (x: number, y: number) => {
      const r = el.getBoundingClientRect();
      return (Math.atan2(y - (r.top + r.height / 2), x - (r.left + r.width / 2)) * 180) / Math.PI;
    };
    const unwrap = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const p = pointerAngle(e.clientX, e.clientY);
      down = { x: e.clientX, y: e.clientY, a: angle.current, p, t: performance.now(), id: e.pointerId };
      lastMove = { p, t: down.t };
    };
    const onMove = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return;
      if (!dragging) {
        if (Math.hypot(e.clientX - down.x, e.clientY - down.y) < 7) return;
        dragging = true;
        el.setPointerCapture(e.pointerId);
        el.classList.add("is-dragging");
        target.current = null;
        velocity.current = 0;
      }
      const p = pointerAngle(e.clientX, e.clientY);
      angle.current += unwrap(p - lastMove.p);
      const now = performance.now();
      const dtm = Math.max(8, now - lastMove.t);
      velocity.current = velocity.current * 0.6 + ((unwrap(p - lastMove.p) / dtm) * 1000) * 0.4;
      lastMove = { p, t: now };
    };
    const onUp = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return;
      if (dragging) {
        justDragged.current = true; // the click that follows a drag must not open anything
        window.setTimeout(() => (justDragged.current = false), 0);
        el.classList.remove("is-dragging");
        if (performance.now() - lastMove.t > 90) velocity.current = 0;
        velocity.current = Math.max(-400, Math.min(400, velocity.current));
      }
      dragging = false;
      down = null;
    };
    const onClickCapture = (e: MouseEvent) => {
      if (justDragged.current) {
        e.stopPropagation();
        e.preventDefault();
      }
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("click", onClickCapture, true);

    // scrolling the page turns the wheel a little (only while it's on screen and nothing is open)
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (onScreen.current && phaseRef.current === "closed" && target.current === null && !reduce) {
        angle.current += (y - lastY) * SCROLL_DEG_PER_PX * (side === "left" ? 1 : -1);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (target.current !== null) {
        const diff = target.current - angle.current;
        angle.current += diff * Math.min(1, dt * 7);
        if (Math.abs(diff) < 0.15) {
          angle.current = target.current;
          target.current = null;
        }
      } else if (Math.abs(velocity.current) > 0.5) {
        // coast after a drag flick
        angle.current += velocity.current * dt;
        velocity.current *= Math.pow(0.06, dt);
      } else if (!paused.current && !reduce && onScreen.current && !dragging) {
        angle.current += DEG_PER_SEC * dt * (side === "left" ? 1 : -1);
      }
      place(angle.current);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("scroll", onScroll);
    };
  }, [side, front]);

  // turn the wheel the short way round so a copy of event `ev` faces the free space
  const turnTo = (ev: number) => {
    let best = Infinity;
    slots.filter((s) => s.ev === ev).forEach((s) => {
      let d = (front - s.a - angle.current) % 360;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      if (Math.abs(d) < Math.abs(best)) best = d;
    });
    velocity.current = 0;
    paused.current = true;
    target.current = angle.current + best;
  };

  const open = (k: number) => {
    const ev = slots[k].ev;
    const p = phaseRef.current;
    if (p === "closed") {
      turnTo(ev);
      // 1) every letter of the names flies off to a random edge of the screen,
      // 2) the event's info arrives in the free space, each piece faded in or from a random edge
      scatter(sectionRef.current?.querySelectorAll<HTMLElement>(".wheel__name .vox-slot"));
      setOpenIdx(ev);
      setPhase("leaving");
      later(() => setPhase("opening"), 620);
      later(() => phaseRef.current === "opening" && setPhase("open"), 1700);
    } else if (p === "open" && ev !== openIdx) {
      // another poster while one is open: the current info flies out, the new one flies in
      turnTo(ev);
      setPhase("closing");
      later(() => {
        setOpenIdx(ev);
        setPhase("leaving");
      }, 460);
      later(() => setPhase("opening"), 560);
      later(() => phaseRef.current === "opening" && setPhase("open"), 1600);
    }
  };

  const close = useCallback(() => {
    if (phaseRef.current !== "open" && phaseRef.current !== "opening") return;
    setPhase("closing");
    later(() => {
      setOpenIdx(null);
      setPhase("returning");
    }, 650);
    later(() => {
      setPhase("closed");
      paused.current = false;
    }, 1500);
  }, []);

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIdx, close]);

  const select = (i: number) => {
    const k = slots.findIndex((s) => s.ev === ((i % items.length) + items.length) % items.length);
    if (k >= 0) open(k);
  };

  // once the info is in the page (still invisible), give each piece its own entrance
  useLayoutEffect(() => {
    if (phase !== "leaving") return;
    fit();
    const pieces = sectionRef.current?.querySelectorAll<HTMLElement>(".wpanel .evs > *, .wpanel .evside .sk, .wpanel .wfly, .wpanel__x");
    pieces?.forEach((p) => (Math.random() < 0.4 ? fadeOnly(p) : edgeTarget(p, 1)));
  }, [phase, openIdx]);

  // The info never scrolls inside itself: if it's taller than the free space, shrink it to fit.
  const fit = () => {
    const panel = sectionRef.current?.querySelector<HTMLElement>(".wpanel");
    const body = panel?.querySelector<HTMLElement>(".wpanel__body");
    if (!panel || !body) return;
    body.style.setProperty("--fit", "1");
    const room = panel.clientHeight;
    const need = body.scrollHeight;
    body.style.setProperty("--fit", String(Math.min(1, room / need).toFixed(3)));
  };
  useEffect(() => {
    if (openIdx === null) return;
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [openIdx]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`wsec wsec--${side} wsec--${shape} is-${phase}`}
      data-reel={reel}
      style={{ "--pw": `calc(var(--R) * ${frame.toFixed(3)})` } as CSSProperties}
    >
      <span className="wsec__reel">
        Reel {String(reel + 1).padStart(2, "0")}
        {label && <b>{label}</b>}
      </span>
      <p className="wsec__hint">{hint}</p>
      <div
        ref={wheelRef}
        className="wheel"
        onPointerEnter={() => (paused.current = true)}
        onPointerLeave={() => (paused.current = phaseRef.current !== "closed")}
      >
        <i className="wheel__hub" aria-hidden="true" />
        <i className="wheel__track" aria-hidden="true" />
        {slots.map((s) => {
          const item = items[s.ev];
          return (
            <button
              key={`p${s.k}`}
              type="button"
              className={`wheel__poster${openIdx === s.ev ? " is-active" : ""}`}
              onClick={() => open(s.k)}
              aria-label={`Open ${item.title}`}
              tabIndex={s.k < items.length ? 0 : -1}
            >
              <img src={item.thumb} alt="" loading="lazy" decoding="async" draggable={false} />
            </button>
          );
        })}
        {slots.map((s) => {
          const item = items[s.ev];
          return (
            <button
              key={`n${s.k}`}
              type="button"
              className="wheel__name"
              onClick={() => open(s.k)}
              tabIndex={-1}
              aria-hidden="true"
            >
              {liveNames ? <VoxTitle text={item.title} as="span" className="wname" entered /> : <StaticName text={item.title} />}
            </button>
          );
        })}
      </div>

      {openIdx !== null && (
        <div key={openIdx} className="wpanel" role="region" aria-label={items[openIdx].title}>
          <button type="button" className="wpanel__x" onClick={close} aria-label="Close">
            ×
          </button>
          <div className={`wpanel__body ${bodyClass}`}>{renderPanel(openIdx, { select, close, count: items.length })}</div>
        </div>
      )}
    </section>
  );
}

