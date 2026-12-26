import { useRef } from "react";
import { Link } from "react-router-dom";
import VoxPageHead from "@/components/vox/VoxPageHead";
import useReveal from "@/components/VoxHero/useReveal";
import homeData from "@/data/home.json";
import { EVENTS, small } from "./Events/vox/eventVox";
import "@/components/VoxHero/VoxHero.css";
import "@/components/VoxHero/VoxSections.css";
import "./Events/vox/eventsVox.css";
import "@/components/vox/voxPages.css";

// Events landing: a look back at Globus '26, then the 2025–26 season as a fan of its posters
// with the two ways to browse it.

export default function Events() {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  const ann = homeData.eventAnnouncement;
  const fan = [EVENTS[9], EVENTS[7], EVENTS[2], EVENTS[11], EVENTS[0]].filter(Boolean);
  return (
    <div ref={root} className="evpage vpg">
      <VoxPageHead title="EVENTS" band="Screenings · workshops · contests" />

      <section className="vpg-feature" data-reveal="up">
        <figure className="vpg-feature__photo">
          <img src="/Films-vox/globus-announce.webp" alt="" loading="lazy" decoding="async" />
          <i className="vtape vtape--tl" />
          <span className="vstamp">Look back</span>
        </figure>
        <div className="vpg-info">
          <h2 className="vpg-title">
            <span>{ann.title}</span>
          </h2>
          <p className="vpg-note">{ann.description}</p>
          <Link to={ann.buttonLink} className="vpg-btn">
            {ann.buttonText} →
          </Link>
        </div>
      </section>

      <section className="vpg-season" data-reveal="up">
        <span className="vpg-season__fan" aria-hidden="true">
          {fan.map((e, k) => (
            <img key={e.id} src={small(e.poster, "md")} alt="" loading="lazy" decoding="async" style={{ "--k": k } as React.CSSProperties} />
          ))}
        </span>
        <div className="vpg-info">
          <p className="vpg-kicker">The archive</p>
          <h2 className="vpg-title">
            <span>Season 2025 – 26</span>
          </h2>
          <p className="vpg-note">
            {EVENTS.length} events — from the Alumni Meet to Task Masters. Browse them one by one, or spin through them on the wheels.
          </p>
          <div className="vpg-btns">
            <Link to="/events/2025-26" className="vpg-btn">
              One by one
            </Link>
            <Link to="/events/2025-26/wheel" className="vpg-btn vpg-btn--dark">
              Wheels
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
