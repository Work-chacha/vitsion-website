import { Fragment, useRef } from "react";
import useReveal from "@/components/VoxHero/useReveal";
import usePauseOffscreen from "./vox/usePauseOffscreen";
import { EVENTS, formatDate, small } from "./vox/eventVox";
import { EventSide, EventStory } from "./vox/EventStory";
import { EventsHeader } from "./vox/EventsHeader";
import "@/components/VoxHero/VoxHero.css";
import "./vox/eventsVox.css";

const BLOBS = ["#ffd21f", "#e5392b", "#2457d6", "#e9a3a0", "#3aa357"];

// Events 2025–26, layout 1: every event on its own row, poster and write-up swapping sides each
// time. Cartoon characters act the event out beside the poster, a huge outlined number sits behind,
// a coloured paper blob and doodles frame the poster, and a ticker tape runs between rows.
export default function Events25_26() {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  usePauseOffscreen(root, ".evrow, .evtape");

  return (
    <div ref={root} className="evpage">
      <EventsHeader current="timeline" />
      <div className="evlist">
        {EVENTS.map((event, i) => {
          const flip = i % 2 === 1;
          const ticker = `${event.title} ★ ${formatDate(event.date)} ★ ${event.participants ?? ""} people ★ `;
          return (
            <Fragment key={event.id}>
              <article className={`evrow${flip ? " evrow--flip" : ""}`} data-reveal>
                <span className="evrow__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="evrow__confetti" aria-hidden="true">
                  <i /><i /><i /><i /><i />
                </span>
                <EventSide event={event} index={i} />
                <figure className="evposter">
                  <i className="evposter__blob" style={{ background: BLOBS[i % BLOBS.length] }} aria-hidden="true" />
                  <i className="evposter__tape" aria-hidden="true" />
                  <img src={small(event.poster, "md")} alt={`${event.title} poster`} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
                  <svg className="evposter__doodle" viewBox="0 0 120 80" aria-hidden="true">
                    <path d="M8 60C30 20 70 10 100 30" fill="none" stroke="#15130f" strokeWidth="3.5" strokeLinecap="round" />
                    <path d="M88 18 102 31 84 36" fill="none" stroke="#15130f" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="evposter__stamp">{["Now showing", "Premiere", "Take 1", "Action!"][i % 4]}</span>
                </figure>
                <EventStory event={event} index={i} align={flip ? "right" : "left"} />
              </article>
              {i < EVENTS.length - 1 && (
                <div className={`evtape${flip ? " evtape--rev" : ""}`} aria-hidden="true">
                  <div className="evtape__track">
                    <span>{ticker.repeat(4)}</span>
                    <span>{ticker.repeat(4)}</span>
                  </div>
                </div>
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
