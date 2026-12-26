import { Link } from "react-router-dom";
import VoxTitle from "@/components/VoxHero/VoxTitle";

// Page heading shared by both 2025–26 layouts, with paper tags to switch between them.
export function EventsHeader({ current }: { current: "timeline" | "wheels" }) {
  return (
    <header className="evhead">
      <VoxTitle text="EVENTS" as="h1" className="evhead__title" />
      <span className="evhead__year">2025 – 26</span>
      <nav className="evhead__switch" aria-label="Page layout">
        <Link to="/events/2025-26" className={`evhead__tab${current === "timeline" ? " is-on" : ""}`} aria-current={current === "timeline" ? "page" : undefined}>
          One by one
        </Link>
        <Link to="/events/2025-26/wheel" className={`evhead__tab${current === "wheels" ? " is-on" : ""}`} aria-current={current === "wheels" ? "page" : undefined}>
          Wheels
        </Link>
      </nav>
    </header>
  );
}
