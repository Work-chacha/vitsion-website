import { useEffect, useRef, useState, type CSSProperties } from "react";
import VoxPageHead from "@/components/vox/VoxPageHead";
import VoxTitle from "@/components/VoxHero/VoxTitle";
import useReveal from "@/components/VoxHero/useReveal";
import { CREW } from "@/data/team";
import "@/components/VoxHero/VoxHero.css";
import "@/components/VoxHero/VoxSections.css";
import "./Events/vox/eventsVox.css";
import "@/components/vox/voxPages.css";
import "./team.css";

// Team as a film poster: the whole crew, cut out of their photos, stands together on one stage.
// Pick someone and the house lights drop, a spotlight swings over, they step forward and their
// name card lands beside them. Below, everyone gets a row of their own (data in src/data/team.ts).
// Cut-outs live in public/teams/vox/cut, the row photos in public/teams/vox/photo.

type Member = {
  name: string;
  role: string;
  film: string;
  cut: string;
  color: string;
  /** image height in heads, so every face on the stage ends up about the same size */
  h: number;
  /** place on the stage: x in %, y = top of the head in heads, z = who stands in front */
  at: { x: number; y: number; z: number };
  /** the same, for phones */
  phone: { x: number; y: number; z: number };
  /** how far down they come when they step forward (for people standing at the back) */
  drop?: number;
  /** where they walk to in the spotlight (x in %), so the name card has room beside them */
  go?: number;
};

// left to right, as they stand
const CAST: Member[] = [
  { name: "Mohana Ramanan", role: "Vice Chairperson", film: "Ante Sundaraniki", cut: "mohana", color: "#2457d6", h: 3.2, at: { x: 13, y: 1.45, z: 2 }, phone: { x: 19, y: 0.95, z: 2 }, drop: 0.2 },
  { name: "Gurusreeram", role: "Chairperson", film: "Vinnaithaandi Varuvaayaa", cut: "guru", color: "#e5392b", h: 4, at: { x: 31, y: 0.85, z: 3 }, phone: { x: 25, y: 2.3, z: 4 } },
  { name: "Vineeth Radhakrishnan", role: "Faculty Coordinator", film: "Manichitratazhu", cut: "vineeth", color: "#ffd21f", h: 3, at: { x: 51, y: 0.12, z: 1 }, phone: { x: 51, y: 0.1, z: 1 }, drop: 1.6, go: 27 },
  { name: "Thanmayya Vinod", role: "Joint Secretary", film: "Black Swan", cut: "thanmayya", color: "#e5392b", h: 3, at: { x: 50, y: 1.75, z: 4 }, phone: { x: 51, y: 2.75, z: 5 }, go: 28 },
  { name: "Srivathsan", role: "Secretary", film: "Meiyazhagan", cut: "srivathsan", color: "#ffd21f", h: 4, at: { x: 69, y: 0.9, z: 3 }, phone: { x: 82, y: 0.95, z: 2 } },
  { name: "Rashmi", role: "Vice Chairperson", film: "Hi Nanna", cut: "rashmi", color: "#2457d6", h: 4.4, at: { x: 87, y: 1.1, z: 2 }, phone: { x: 78, y: 2.45, z: 4 } },
];

// top billing first
const CREDITS: [string, string[]][] = [
  ["Faculty Coordinator", ["Vineeth Radhakrishnan"]],
  ["Chairperson", ["Gurusreeram"]],
  ["Vice Chairpersons", ["Mohana Ramanan", "Rashmi"]],
  ["Secretary", ["Srivathsan"]],
  ["Joint Secretary", ["Thanmayya Vinod"]],
];

const place = (m: Member, i: number) =>
  ({
    "--x": m.at.x, "--go": m.go ?? m.at.x, "--y": m.at.y, "--z": m.at.z,
    "--px": m.phone.x, "--py": m.phone.y, "--pz": m.phone.z,
    "--h": m.h, "--drop": m.drop ?? 0, "--i": i, "--c": m.color,
  }) as CSSProperties;

export default function Team() {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  const [sel, setSel] = useState<number | null>(null);
  const who = sel === null ? null : CAST[sel];
  const toggle = (i: number) => setSel((s) => (s === i ? null : i));
  const step = (d: number) => setSel((s) => (s === null ? 0 : (s + d + CAST.length) % CAST.length));

  // phones: the tags sit under the stage, so bring the stage back into view when one is tapped
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const top = stage.current?.getBoundingClientRect().top ?? 0;
    if (sel !== null && top < 0 && window.innerWidth < 768) window.scrollBy({ top: top - 70, behavior: "smooth" });
  }, [sel]);

  useEffect(() => {
    if (sel === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSel(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sel]);

  return (
    <div ref={root} className="evpage vpg vpg--team">
      <VoxPageHead title="TEAM" band="The people behind the reels" />

      <section className="cast" data-lit={who ? "" : undefined} style={who ? place(who, 0) : undefined} aria-label="The team">
        <div ref={stage} className="cast__stage">
          <div className="cast__rays" aria-hidden="true" />
          <div className="cast__sun" aria-hidden="true" />
          <div className="cast__dark" aria-hidden="true" onClick={() => setSel(null)} />
          <div className="cast__beam" aria-hidden="true"><i /></div>

          {CAST.map((m, i) => (
            <figure key={m.cut} className="cast__fig" style={place(m, i)} data-on={sel === i ? "" : undefined}>
              <div className="cast__rise">
                <img src={`/teams/vox/cut/${m.cut}.webp`} alt={m.name} decoding="async" draggable={false} />
                {/* only the middle of the picture is clickable, so overlapping people don't block each other */}
                <span className="cast__hit" onClick={() => toggle(i)} aria-hidden="true" />
              </div>
            </figure>
          ))}

          <div className="cast__front" aria-hidden="true" />
        </div>

        <div className="cast__tags">
          {CAST.map((m, i) => (
            <button key={m.cut} type="button" className="cast__tag" style={place(m, i)} aria-pressed={sel === i} onClick={() => toggle(i)}>
              <b>{m.name}</b>
              <small>{m.role}</small>
            </button>
          ))}
        </div>

        <div className="cast__card" data-side={who && who.at.x > 60 ? "left" : "right"} aria-live="polite">
          {who ? (
            <div key={who.cut} className="cast__info">
              <div className="cast__clap" aria-hidden="true">
                <i />
                <span>Take</span>
                <b>{String(sel! + 1).padStart(2, "0")}</b>
              </div>
              <div className="cast__who">
                <p className="cast__role">{who.role}</p>
                <VoxTitle text={who.name} as="h2" className="cast__name" hoverOnly />
              </div>
              <p className="cast__ticket">
                <small>Favourite film</small>
                {who.film}
              </p>
              <div className="cast__nav">
                <button
                  type="button"
                  className="cast__more"
                  onClick={() => document.getElementById(`crew-${who.cut}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
                >
                  Full story ↓
                </button>
                <button type="button" onClick={() => step(-1)} aria-label="Previous person">←</button>
                <button type="button" onClick={() => step(1)} aria-label="Next person">→</button>
                <button type="button" onClick={() => setSel(null)} aria-label="Back to everyone">×</button>
              </div>
            </div>
          ) : (
            <p className="cast__hint">Pick someone to put them in the spotlight</p>
          )}
        </div>
      </section>

      {/* one by one: a coloured panel each, with their photo as a big taped print */}
      <section className="crew" aria-label="Meet everyone one by one">
        <VoxTitle text="ONE BY ONE" as="h2" className="crew__title" hoverOnly />
        {CREW.map((m, i) => (
          <article
            key={m.cut}
            id={`crew-${m.cut}`}
            className={`crow crow--${m.color}${i % 2 ? " crow--flip" : ""}`}
          >
            <div className="crow__panel" aria-hidden="true" />
            <div className="crow__pic" data-reveal={i % 2 ? "right" : "left"}>
              <figure className="crow__print">
                <img src={`/teams/vox/photo/${m.cut}.webp`} alt={m.name} loading="lazy" decoding="async" />
                <i className="vtape vtape--tl" />
                <i className="vtape vtape--br" />
              </figure>
            </div>
            <div className="crow__text" data-reveal="up">
              <p className="crow__role">{m.role}</p>
              <VoxTitle text={m.name} as="h3" className="crow__name" hoverOnly />
              <p className="crow__about">{m.about}</p>
              {m.films.length > 0 && (
                <ul className="crow__films">
                  {m.films.map((f) => (
                    <li key={f.title}>
                      <img src={f.poster} alt="" loading="lazy" decoding="async" />
                      <span>
                        <b>{f.title}</b>
                        <small>{f.did}</small>
                        {f.link && (
                          <a href={f.link} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${f.title} on YouTube`}>
                            ▶ Watch
                          </a>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="crow__fav">
                <small>Favourite film</small>
                {m.film}
              </p>
            </div>
          </article>
        ))}
      </section>

      {/* the small print at the bottom of a film poster */}
      <section className="credits" data-reveal="up" aria-label="Credits">
        <p className="credits__top">VITSION Movie Makers presents</p>
        <dl>
          {CREDITS.map(([role, names]) => (
            <div key={role}>
              <dt>{role}</dt>
              <dd>{names.join(" & ")}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
