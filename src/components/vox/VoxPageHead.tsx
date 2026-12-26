import type { ReactNode } from "react";
import VoxTitle from "@/components/VoxHero/VoxTitle";

// Page heading for the Vox pages: still cut-out letters (they restyle only under the pointer),
// an optional yellow band, and anything else (tabs, an index) underneath.
export default function VoxPageHead({ title, band, children }: { title: string; band?: string; children?: ReactNode }) {
  return (
    <header className="evhead vph">
      <VoxTitle text={title} as="h1" className="evhead__title" hoverOnly />
      {band && <span className="evhead__year">{band}</span>}
      {children}
    </header>
  );
}
