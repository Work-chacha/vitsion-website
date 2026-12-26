import VoxWheel from "@/components/vox/VoxWheel";
import VoxTitle from "@/components/VoxHero/VoxTitle";
import wheels from "@/data/galleryWheels.json";
import { formatDate } from "./Events/vox/eventVox";
import "@/components/VoxHero/VoxHero.css";
import "./Events/vox/eventsVox.css";

// Gallery: the club's photos and posters sorted into themed reels, each a half-visible wheel against
// alternate edges of the screen (the same wheel as the Events page). Open a frame and it shows big
// in the free space, with its caption, previous / next, and the rest of its reel to jump to.

type Photo = { title: string; thumb: string; full: string; w: number; h: number; date: string };
type Reel = { title: string; shape: "portrait" | "landscape"; items: Photo[] };
const REELS = wheels as Reel[];
const TOTAL = REELS.reduce((n, r) => n + r.items.length, 0);

export default function Gallery() {
  return (
    <div className="evpage evpage--wheels gal">
      <header className="evhead gal__head">
        <VoxTitle text="GALLERY" as="h1" className="evhead__title" hoverOnly />
        <p className="evhead__year">
          {TOTAL} frames · {REELS.length} reels
        </p>
        <nav className="gal__index" aria-label="Reels">
          {REELS.map((r, i) => (
            <a key={r.title} href={`#reel-${i + 1}`}>
              <i>{String(i + 1).padStart(2, "0")}</i>
              {r.title}
              <small>{r.items.length}</small>
            </a>
          ))}
        </nav>
      </header>

      {REELS.map((reel, i) => {
        const side = i % 2 === 0 ? "left" : "right";
        return (
          <VoxWheel
            key={reel.title}
            id={`reel-${i + 1}`}
            items={reel.items}
            side={side}
            reel={i}
            label={reel.title}
            shape={reel.shape}
            hint="Click a frame or a name to see it big. Drag the wheel to spin it."
            bodyClass="gview"
            renderPanel={(k, { select }) => {
              const ph = reel.items[k];
              return (
                <>
                  <p className="gview__count wfly">
                    {reel.title} <b>{k + 1}</b> / {reel.items.length}
                  </p>
                  <figure className={`gview__frame wfly${ph.h > ph.w ? " is-tall" : ""}`}>
                    <i className="gview__tape" aria-hidden="true" />
                    <img src={ph.full} alt={ph.title} width={ph.w} height={ph.h} decoding="async" />
                  </figure>
                  <div className="gview__cap wfly">
                    <h2 className="gview__title">
                      <span>{ph.title}</span>
                    </h2>
                    {ph.date && <span className="evs__tag evs__tag--date">{formatDate(ph.date)}</span>}
                  </div>
                  <div className="gview__nav wfly">
                    <button type="button" onClick={() => select(k - 1)} aria-label="Previous">
                      ←
                    </button>
                    <div className="gview__strip">
                      {reel.items.map((o, j) => (
                        <button
                          key={o.thumb}
                          type="button"
                          className={j === k ? "is-on" : ""}
                          onClick={() => select(j)}
                          aria-label={`${o.title} ${j + 1}`}
                        >
                          <img src={o.thumb} alt="" loading="lazy" decoding="async" />
                        </button>
                      ))}
                    </div>
                    <button type="button" onClick={() => select(k + 1)} aria-label="Next">
                      →
                    </button>
                  </div>
                </>
              );
            }}
          />
        );
      })}
    </div>
  );
}
