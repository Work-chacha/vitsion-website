import { EVENTS, small } from "./vox/eventVox";
import { EventSide, EventStory } from "./vox/EventStory";
import { EventsHeader } from "./vox/EventsHeader";
import VoxWheel from "@/components/vox/VoxWheel";
import "@/components/VoxHero/VoxHero.css";
import "./vox/eventsVox.css";

// Events 2025–26, layout 2: the events are split over four half-visible wheels that sit against
// alternate edges of the screen. Posters ride the rim, event names ride a wider ring that sweeps
// through the space beside it in live, ever-changing cut-out letters. Clicking either turns the wheel
// to bring that event to the front: the names scatter / fade away, then the write-up and characters
// fly in from every side. The × sends them back out and the names fly home. Clicking another poster
// while one is open swaps the info over. The wheel can also be dragged round, and page scrolling
// turns it.

function chunk<T>(list: T[], parts: number): T[][] {
  const size = Math.ceil(list.length / parts);
  return Array.from({ length: parts }, (_, i) => list.slice(i * size, i * size + size)).filter((c) => c.length);
}

export default function Events25_26Wheel() {
  const groups = chunk(EVENTS, 4);
  let offset = 0;
  return (
    <div className="evpage evpage--wheels">
      <EventsHeader current="wheels" />
      {groups.map((g, i) => {
        const o = offset;
        offset += g.length;
        const side = i % 2 === 0 ? "left" : "right";
        return (
          <VoxWheel
            key={i}
            items={g.map((e) => ({ title: e.title, thumb: small(e.poster, "md") }))}
            side={side}
            reel={i}
            liveNames
            renderPanel={(k) => (
              <>
                <EventStory event={g[k]} index={o + k} align={side} />
                <EventSide event={g[k]} index={o + k} />
              </>
            )}
          />
        );
      })}
    </div>
  );
}
