import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import homeData from "@/data/home.json";
import VoxTitle from "./VoxTitle";
import useReveal from "./useReveal";
import { paperClip } from "./letterStyles";
import "./VoxHero.css";
import "./VoxSections.css";

// Upcoming film + event highlight (Globus), pasted up like the hero: a taped poster with a rubber stamp,
// and a torn event photo with its title on a yellow strip.

export default function VoxUpcoming() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  const film = homeData.upcomingMovie.images || [];
  const event = homeData.eventAnnouncement;
  const [shown, setShown] = useState(0);
  const clips = useMemo(() => Array.from({ length: 4 }, () => paperClip(true)), []);

  // several posters take turns, as before
  useEffect(() => {
    if (film.length < 2) return;
    const t = window.setInterval(() => setShown((i) => (i + 1) % film.length), 10000);
    return () => clearInterval(t);
  }, [film.length]);

  return (
    <section ref={ref} className="vsec vsec--upcoming">
      {film.length > 0 && (
        <div className="vup-film">
          <VoxTitle text="UPCOMING FILM" as="h2" className="vsec__vox" />
          <Link to="/films" className="vup-poster" data-reveal="up" aria-label="Upcoming film: see all films">
            <span className="vup-poster__mat">
              {film.map((src, i) => (
                <img key={src} src={src} alt="" loading="lazy" decoding="async" className={i === shown ? "is-shown" : ""} />
              ))}
            </span>
            <i className="vtape vtape--tl" />
            <i className="vtape vtape--br" />
            <span className="vstamp" aria-hidden="true">Coming soon</span>
          </Link>
        </div>
      )}

      <div className="vup-event">
        <VoxTitle text="EVENT HIGHLIGHT" as="h2" className="vsec__vox" />
        <div className="vup-card">
          <figure className="vup-photo" data-reveal="left">
            <div className="vup-photo__paper" style={{ clipPath: clips[0] }}>
              <img src="/Home/vox/globus-photo.webp" alt="" loading="lazy" decoding="async" />
            </div>
            <i className="vtape vtape--tl" />
          </figure>

          <div className="vup-info">
            <div className="vup-band" data-reveal="wipe" style={{ clipPath: clips[1] }}>
              <h3 className="vup-title">{event.title}</h3>
            </div>
            <div className="vnote vup-note" data-reveal="right" style={{ clipPath: clips[2] }}>
              <p>{event.description}</p>
            </div>
            <div className="vup-actions" data-reveal="up">
              <button type="button" className="vtag vtag--yellow" onClick={() => (window.location.href = event.buttonLink)}>
                {event.buttonText}
              </button>
              <button type="button" className="vtag" onClick={() => (window.location.href = "")}>
                BROCHURE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
