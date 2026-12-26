import { EVENT_VOX, Sticker, formatDate, small, type EventItem } from "./eventVox";

// The text side of an event: a sticker strip, the title band, date / headcount tags, the typed
// write-up and a few photo prints, then another sticker strip. Used by both Events pages.
export function EventStory({ event, index, align }: { event: EventItem; index: number; align: "left" | "right" }) {
  const vox = EVENT_VOX[event.id];
  const gallery = (event.galleryImages || []).filter((g, i, a) => a.indexOf(g) === i).slice(0, 3);
  return (
    <div className={`evs evs--${align}`}>
      {vox && (
        <div className="evs__strip evs__strip--top">
          {vox.top.map((s, i) => <Sticker key={i} def={s} i={i + 10} salt={index} />)}
        </div>
      )}
      <span className="evs__no">No. {String(index + 1).padStart(2, "0")}</span>
      <h2 className="evs__title">
        {/* Marathon's K reads like an H, so K is set in Bebas Neue */}
        <span>{event.title.split(/([Kk])/).map((part, i) => (/^[Kk]$/.test(part) ? <b key={i} className="evs__k">{part}</b> : part))}</span>
      </h2>
      <div className="evs__tags">
        {event.date && <span className="evs__tag evs__tag--date">{formatDate(event.date)}</span>}
        {event.participants && <span className="evs__tag evs__tag--count">{event.participants} participants</span>}
      </div>
      <p className="evs__note">{event.longDescription || event.description}</p>
      {gallery.length > 0 && (
        <div className="evs__prints">
          {gallery.map((g, i) => (
            <figure key={g} className="evs__print" style={{ ["--r" as string]: `${[-4, 3, -2][i]}deg` }}>
              <img src={small(g)} alt={`${event.title} photo ${i + 1}`} loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      )}
      {vox?.bottom && (
        <div className="evs__strip evs__strip--bottom">
          {vox.bottom.map((s, i) => <Sticker key={i} def={s} i={i + 20} salt={index} />)}
        </div>
      )}
    </div>
  );
}

export function EventSide({ event, index }: { event: EventItem; index: number }) {
  const vox = EVENT_VOX[event.id];
  if (!vox) return null;
  return (
    <div className="evside">
      {vox.side.map((s, i) => <Sticker key={i} def={s} i={i} salt={index} />)}
    </div>
  );
}
