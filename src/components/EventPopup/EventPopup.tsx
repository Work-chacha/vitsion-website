import { useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import HoloPosterCard from "./HoloPosterCard";
import logoIcon from "@/assets/vitsion-logo-icon.png";
import "./EventPopup.css";

export type PopupEvent = {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  poster: string;
  galleryImages?: string[];
  date?: string;
  participants?: string;
};

type Props = {
  event: PopupEvent | null;
  open: boolean;
  onClose: () => void;
  /** Small label above the title, e.g. "Event · 2025–26". */
  label?: string;
};

const formatDate = (date?: string) => {
  if (!date) return "";
  const [y, m, d] = date.split("-").map(Number);
  if (!y || !m || !d) return date;
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};

// Shrinks a one-line title until it fits its box (long names in the card footer).
function FitTitle({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.setProperty("--fit", "1");
      const over = el.scrollWidth / Math.max(1, el.clientWidth);
      el.style.setProperty("--fit", String(over > 1 ? Math.max(0.5, 0.98 / over) : 1));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, [children]);
  return (
    <h3 ref={ref} className="event-popup__card-title">
      {children}
    </h3>
  );
}

export default function EventPopup({ event, open, onClose, label = "Event" }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      html.style.overflow = previousOverflow;
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [open]);

  if (!open || !event) return null;

  const gallery = event.galleryImages?.filter(Boolean) ?? [];
  const participants = event.participants ? `${event.participants} participant${event.participants === "1" ? "" : "s"}` : "";
  const date = formatDate(event.date);
  const titleId = `event-popup-title-${event.id}`;

  return createPortal(
    <div
      className="event-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button ref={closeRef} type="button" className="event-popup__close" onClick={onClose} aria-label="Close">
        <X size={22} />
      </button>

      <div
        className="event-popup__stage"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="event-popup__poster">
          <HoloPosterCard key={event.id} image={event.poster} logo={logoIcon} alt={`${event.title} poster`}>
            <FitTitle>{event.title}</FitTitle>
            {participants && <span className="event-popup__card-meta">{participants}</span>}
          </HoloPosterCard>
        </div>

        <article className="event-popup__info">
          <header className="event-popup__head">
            <span className="event-popup__label">{label}</span>
            {date && (
              <time className="event-popup__date" dateTime={event.date}>
                {date}
              </time>
            )}
          </header>
          <h2 id={titleId} className="event-popup__title">
            {event.title}
          </h2>
          <p className="event-popup__text">{event.longDescription || event.description}</p>

          {gallery.length > 0 && (
            <section className="event-popup__gallery" aria-label="Gallery">
              <div className="event-popup__gallery-head">
                <h3>Gallery</h3>
                <span>
                  {gallery.length} photo{gallery.length === 1 ? "" : "s"}
                </span>
              </div>
              <div className="event-popup__grid">
                {gallery.map((src, i) => (
                  <img key={src + i} src={src} alt={`${event.title} photo ${i + 1}`} loading="lazy" decoding="async" />
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </div>,
    document.body,
  );
}
