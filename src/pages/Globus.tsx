import { useRef } from "react";
import { Link } from "react-router-dom";
import VoxPageHead from "@/components/vox/VoxPageHead";
import useReveal from "@/components/VoxHero/useReveal";
import homeData from "@/data/home.json";
import { GLOBUS_TRACKS, globusPoster } from "@/data/globus";
import { GlobusTabs } from "./GlobusEvents/GlobusTrackPage";
import "@/components/VoxHero/VoxHero.css";
import "@/components/VoxHero/VoxSections.css";
import "@/pages/Events/vox/eventsVox.css";
import "@/components/vox/voxPages.css";

// Globus '26, VITSION's film fest: the poster, its three tracks as paper cards with a fan of their
// event posters, and the sponsors on pinned labels.

const SPONSORS = [
  { tier: "Title sponsors", logos: ["t1", "t2"], cls: "is-title" },
  { tier: "Gold sponsor", logos: ["s2"], cls: "is-gold" },
  { tier: "Silver sponsor", logos: ["s1"], cls: "is-silver" },
];

export default function Globus() {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  const ann = homeData.eventAnnouncement;
  return (
    <div ref={root} className="evpage vpg vpg--globus">
      <VoxPageHead title="GLOBUS" band="'26 · VITSION's film fest">
        <GlobusTabs />
      </VoxPageHead>

      <section className="vpg-hero" data-reveal="up">
        <figure className="vpg-hero__print">
          <img src="/Globus/vox/hero-lg.webp" alt="Globus '26" decoding="async" />
          <i className="vtape vtape--tl" />
          <i className="vtape vtape--tr" />
          <span className="vstamp">March 2026</span>
        </figure>
        <p className="vpg-note vpg-hero__note">{ann.description}</p>
      </section>

      <section className="vpg-tracks">
        {GLOBUS_TRACKS.map((t, i) => (
          <Link key={t.key} to={t.path} className="vpg-track" style={{ "--track": t.color } as React.CSSProperties} data-reveal="up">
            <span className="vpg-track__fan" aria-hidden="true">
              {t.events.slice(0, 3).map((e, k) => (
                <img key={e.poster} src={globusPoster(e.poster)} alt="" loading="lazy" decoding="async" style={{ "--k": k } as React.CSSProperties} />
              ))}
            </span>
            <span className="vpg-track__no">0{i + 1}</span>
            <span className="vpg-track__name">{t.name}</span>
            <span className="vpg-track__line">{t.tagline}</span>
            <span className="vpg-track__go">
              {t.events.length} events <b>→</b>
            </span>
          </Link>
        ))}
      </section>

      <section className="vpg-sponsors" aria-label="Sponsors">
        {SPONSORS.map((s) => (
          <div key={s.tier} className={`vpg-sponsor ${s.cls}`} data-reveal="up">
            <h2 className="vpg-sponsor__tier">{s.tier}</h2>
            <div className="vpg-sponsor__logos">
              {s.logos.map((l) => (
                <span key={l} className="vpg-sponsor__card">
                  <img src={`/Globus/vox/${l}-logo.webp`} alt={s.tier} loading="lazy" decoding="async" />
                  <i className="vtape vtape--tl" />
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
