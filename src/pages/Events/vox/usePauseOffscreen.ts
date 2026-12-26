import { useEffect, type RefObject } from "react";

// Marks each matching element inside `root` with .is-off while it is outside the viewport, so its
// CSS animations pause (see eventsVox.css). Keeps long, sticker-heavy pages smooth.
export default function usePauseOffscreen(root: RefObject<HTMLElement>, selector: string) {
  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const items = el.querySelectorAll<HTMLElement>(selector);
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("is-off", !e.isIntersecting)),
      { rootMargin: "150px 0px" },
    );
    items.forEach((i) => {
      i.classList.add("is-off");
      obs.observe(i);
    });
    return () => obs.disconnect();
  }, [root, selector]);
}
