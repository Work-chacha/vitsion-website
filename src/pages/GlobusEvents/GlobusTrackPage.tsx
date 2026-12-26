import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import VoxPageHead from "@/components/vox/VoxPageHead";
import useReveal from "@/components/VoxHero/useReveal";
import { GLOBUS_TRACKS, globusPoster, type GlobusTrack } from "@/data/globus";
import "@/components/VoxHero/VoxHero.css";
import "@/components/VoxHero/VoxSections.css";
import "@/pages/Events/vox/eventsVox.css";
import "@/components/vox/voxPages.css";

// One Globus track (Create / Compete / Conquer): each event as a taped poster beside its details.
// (the open state is a data attribute: changing className would wipe the .is-in that useReveal adds)
// "Rules & details" unfolds the event's info sheets in place, under the row (no pop-up).

export function GlobusTabs({ current }: { current?: GlobusTrack["key"] }) {
  return (
    <nav className="evhead__switch vpg-tabs" aria-label="Globus">
      <Link to="/globus" className={`evhead__tab${current ? "" : " is-on"}`}>
        Globus
      </Link>
      {GLOBUS_TRACKS.map((t) => (
        <Link key={t.key} to={t.path} className={`evhead__tab${current === t.key ? " is-on" : ""}`} aria-current={current === t.key ? "page" : undefined}>
          {t.name}
        </Link>
      ))}
    </nav>
  );
}

export default function GlobusTrackPage({ track }: { track: GlobusTrack["key"] }) {
  const t = GLOBUS_TRACKS.find((x) => x.key === track)!;
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div ref={root} className="evpage vpg" style={{ "--track": t.color } as React.CSSProperties}>
      <VoxPageHead title={t.name.toUpperCase()} band={t.tagline}>
        <GlobusTabs current={t.key} />
      </VoxPageHead>

      <div className="vpg-list">
        {t.events.map((e, i) => (
          <article key={e.title} className={`vpg-row${i % 2 ? " vpg-row--flip" : ""}`} data-open={open === i || undefined} data-reveal="up">
            <figure className="vpg-print">
              <img src={globusPoster(e.poster)} alt={`${e.title} poster`} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
              <i className="vtape vtape--tl" />
              <i className="vtape vtape--br" />
              <span className="vpg-print__no">{String(i + 1).padStart(2, "0")}</span>
            </figure>
            <div className="vpg-info">
              <h2 className="vpg-title">
                <span>{e.title}</span>
              </h2>
              <div className="vpg-tags">
                <span className="evs__tag evs__tag--date">{e.date}</span>
                <span className="evs__tag vpg-tag--time">{e.time}</span>
                <span className="evs__tag evs__tag--count">{e.venue}</span>
              </div>
              <p className="vpg-note">{e.desc}</p>
              <button type="button" className="vpg-btn" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                {open === i ? "Fold it back" : "Rules & details"}
              </button>
            </div>
            <div className="vpg-sheets" aria-hidden={open !== i}>
              {open === i &&
                e.sheets.map((s, k) => (
                  <a key={s} href={globusPoster(s, "lg")} target="_blank" rel="noopener noreferrer" className="vpg-sheet" style={{ "--k": k } as React.CSSProperties}>
                    <img src={globusPoster(s, "lg")} alt={`${e.title} details ${k + 1}`} decoding="async" />
                  </a>
                ))}
            </div>
          </article>
        ))}
      </div>
      <GlobusTabs current={t.key} />
    </div>
  );
}
