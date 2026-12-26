import { useRef } from "react";
import VoxPageHead from "@/components/vox/VoxPageHead";
import useReveal from "@/components/VoxHero/useReveal";
import rawFilms from "@/data/films.json";
import "@/components/VoxHero/VoxHero.css";
import "@/components/VoxHero/VoxSections.css";
import "./Events/vox/eventsVox.css";
import "@/components/vox/voxPages.css";

// Films: the upcoming project as a taped "coming soon" poster, then every finished short as a row —
// poster, title, director, synopsis and a link to watch it.

type Film = { title: string; desc: string; poster: string; director: string; link: string; genre?: string; language?: string };
const data = rawFilms as { row1: Film[]; row2: Film[] };
const FILMS = [...data.row1, ...data.row2];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const watchUrl = (l: string) => (/^https?:\/\//.test(l) ? l : `https://${l}`);

export default function Films() {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  return (
    <div ref={root} className="evpage vpg">
      <VoxPageHead title="FILMS" band="Made by VITSION" />

      <section className="vpg-upcoming" data-reveal="up">
        <figure className="vpg-print vpg-print--big">
          <img src="/Films-vox/upcoming.webp" alt="Upcoming VITSION film" loading="eager" decoding="async" />
          <i className="vtape vtape--tl" />
          <i className="vtape vtape--br" />
          <span className="vstamp">Coming soon</span>
        </figure>
        <div className="vpg-info">
          <p className="vpg-kicker">Upcoming project</p>
          <h2 className="vpg-title">
            <span>Take Care</span>
          </h2>
          <div className="vpg-tags">
            <span className="evs__tag evs__tag--date">Dir. Srivathsan</span>
          </div>
          <p className="vpg-note">“Even when the call is cut, the connections remain.” Starring Dhanvant and Sachin. A Showman Productions × VITSION film.</p>
        </div>
      </section>

      <h2 className="vpg-section">Now showing</h2>
      <div className="vpg-list">
        {FILMS.map((f, i) => (
          <article key={f.title} className={`vpg-row${i % 2 ? " vpg-row--flip" : ""}`} data-reveal="up">
            <figure className="vpg-print">
              <img src={`/Films-vox/${slug(f.title)}.webp`} alt={`${f.title} poster`} loading="lazy" decoding="async" />
              <i className="vtape vtape--tl" />
              <span className="vpg-print__no">{String(i + 1).padStart(2, "0")}</span>
            </figure>
            <div className="vpg-info">
              <h2 className="vpg-title">
                <span>{f.title}</span>
              </h2>
              <div className="vpg-tags">
                <span className="evs__tag evs__tag--date">Dir. {f.director.trim()}</span>
              </div>
              <p className="vpg-note">{f.desc}</p>
              <a className="vpg-btn" href={watchUrl(f.link)} target="_blank" rel="noopener noreferrer">
                ▶ Watch on YouTube
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
