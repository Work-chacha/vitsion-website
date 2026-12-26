// The deck of "cut-out" looks a hero letter can take: like a ransom note pasted from magazines.
// Every swap builds a fresh random combination of font + paper + ink + cut shape + print effect,
// so the same letter keeps reappearing in a new style, colour and texture.

export type LetterEffect = "none" | "misregister" | "outline" | "photo" | "halftone" | "shadow";

export type LetterStyle = {
  id: number;
  font: string;
  weight: number;
  italic: boolean;
  /** glyph size as a fraction of the slot height (fonts have very different cap heights) */
  size: number;
  lower: boolean;
  paper: Paper;
  ink: string;
  effect: LetterEffect;
  photo: string;
  clip: string;
  rotate: number;
  shiftY: number;
  tape: boolean;
  tapeAngle: number;
  boilDelay: number;
};

// heavy = thick enough strokes to be filled with a photo / halftone; not = letters it reads badly as
// lowerOnly = its capitals are hard to read (blackletter), so it is only ever used in lowercase
type Font = { family: string; size: number; weight?: number; italic?: boolean; lower?: boolean; lowerOnly?: boolean; heavy?: boolean; not?: string };
type Paper = { name: string; bg: string; inks: string[]; light: boolean; texture?: string };

const INK = {
  black: "#141210",
  cream: "#f3ecdc",
  yellow: "#ffd21f",
  red: "#e5392b",
  blue: "#2457d6",
  white: "#ffffff",
};

// size = glyph font-size / slot height, tuned per font so the capitals look similar in size
export const FONTS: Font[] = [
  { family: "'Bebas Neue'", size: 1.08, heavy: true },
  { family: "'Oswald'", size: 0.86, heavy: true, weight: 700 },
  { family: "'Abril Fatface'", size: 0.86, heavy: true, lower: true },
  { family: "'Playfair Display'", size: 0.86, weight: 900, italic: true, lower: true },
  { family: "'Bungee'", size: 0.74, heavy: true },
  { family: "'Monoton'", size: 0.74, not: "I" },
  { family: "'UnifrakturMaguntia'", size: 0.88, lowerOnly: true, not: "IL" },
  { family: "'Special Elite'", size: 0.9, lower: true },
  { family: "'Rubik Mono One'", size: 0.66, heavy: true },
  { family: "'Shrikhand'", size: 0.78, heavy: true, lower: true },
  { family: "'Ultra'", size: 0.7, heavy: true },
  { family: "'Bodoni Moda'", size: 0.86, weight: 900, lower: true },
  { family: "'Black Ops One'", size: 0.84, heavy: true },
  { family: "'Rampart One'", size: 0.78 },
  { family: "'Fredericka the Great'", size: 0.86 },
  { family: "'Bowlby One SC'", size: 0.7, heavy: true },
  { family: "'Rubik Dirt'", size: 0.8 },
  { family: "'Rubik Glitch'", size: 0.8 },
  { family: "'Marathon'", size: 1.08, heavy: true },
  { family: "'Permanent Marker'", size: 0.84, lower: true },
  { family: "'Outfit'", size: 0.86, heavy: true, weight: 900, lower: true },
];

const grain = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .22 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const PAPERS: Paper[] = [
  { name: "cream", bg: `${grain}, #efe7d4`, inks: [INK.black, INK.red, INK.blue], light: true },
  { name: "newsprint", bg: `${grain}, repeating-linear-gradient(0deg, rgba(0,0,0,.13) 0 1px, transparent 1px 7px), #d8d4c8`, inks: [INK.black, INK.red], light: true },
  { name: "yellow", bg: `${grain}, #ffd21f`, inks: [INK.black, INK.red, INK.blue], light: true },
  { name: "red", bg: `${grain}, #e5392b`, inks: [INK.cream, INK.black, INK.yellow], light: false },
  { name: "black", bg: `${grain}, #151311`, inks: [INK.cream, INK.yellow, INK.red], light: false },
  { name: "kraft", bg: `${grain}, #b8875a`, inks: [INK.black, INK.cream], light: true },
  { name: "blue", bg: `${grain}, #2457d6`, inks: [INK.cream, INK.yellow, INK.black], light: false },
  { name: "graph", bg: `${grain}, linear-gradient(rgba(36,87,214,.28) 1px, transparent 1px) 0 0 / 11px 11px, linear-gradient(90deg, rgba(36,87,214,.28) 1px, transparent 1px) 0 0 / 11px 11px, #f6f3ea`, inks: [INK.black, INK.red, INK.blue], light: true },
  { name: "halftone", bg: `radial-gradient(circle, rgba(0,0,0,.32) 28%, transparent 31%) 0 0 / 7px 7px, #f0e9d8`, inks: [INK.black, INK.red], light: true },
  { name: "coral", bg: `${grain}, #f29b8c`, inks: [INK.black, INK.cream], light: true },
  { name: "sticker", bg: "transparent", inks: [INK.yellow, INK.cream, INK.red], light: false },
];

export const PHOTOS = [
  "/Home/vox/letters/screening1.webp",
  "/Home/vox/letters/workshop1.webp",
  "/Home/vox/letters/cineshark1.webp",
  "/Home/vox/letters/curtain1.webp",
  "/Home/vox/letters/expo2.webp",
];

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
const pct = (v: number) => `${v.toFixed(1)}%`;

/** A scissor cut (a few straight sides) or a torn edge (many small jags). */
export function paperClip(torn = Math.random() < 0.4): string {
  if (!torn) {
    const pts = [
      [rand(0, 6), rand(0, 7)],
      [rand(40, 60), rand(0, 3)],
      [100 - rand(0, 6), rand(0, 7)],
      [100 - rand(0, 4), 100 - rand(0, 8)],
      [rand(0, 7), 100 - rand(0, 5)],
    ];
    return `polygon(${pts.map(([x, y]) => `${pct(x)} ${pct(y)}`).join(", ")})`;
  }
  const out: string[] = [];
  const n = 9;
  for (let i = 0; i <= n; i++) out.push(`${pct((i / n) * 100)} ${pct(rand(0, 5))}`);
  for (let i = 1; i <= n; i++) out.push(`${pct(100 - rand(0, 4))} ${pct((i / n) * 100)}`);
  for (let i = n - 1; i >= 0; i--) out.push(`${pct((i / n) * 100)} ${pct(100 - rand(0, 5))}`);
  for (let i = n - 1; i >= 1; i--) out.push(`${pct(rand(0, 4))} ${pct((i / n) * 100)}`);
  return `polygon(${out.join(", ")})`;
}

let nextId = 1;

/** A new random look, avoiding the given papers/fonts so neighbours and the previous look differ. */
export function randomStyle(letter: string, avoid: { papers?: string[]; fonts?: string[] } = {}): LetterStyle {
  let paper = pick(PAPERS);
  for (let i = 0; i < 6 && avoid.papers?.includes(paper.name); i++) paper = pick(PAPERS);
  const fonts = FONTS.filter((f) => !f.not?.includes(letter));
  let font = pick(fonts);
  for (let i = 0; i < 6 && avoid.fonts?.includes(font.family); i++) font = pick(fonts);

  const roll = Math.random();
  let effect: LetterEffect = "none";
  if (paper.name === "sticker") effect = roll < 0.5 ? "shadow" : "none";
  else if (roll < 0.14 && paper.light) effect = "misregister";
  else if (roll < 0.25 && font.heavy) effect = "outline";
  else if (roll < 0.37 && paper.light && font.heavy) effect = "photo";
  else if (roll < 0.47 && paper.light && font.heavy) effect = "halftone";
  else if (roll < 0.57) effect = "shadow";

  return {
    id: nextId++,
    font: font.family,
    weight: font.weight ?? 400,
    italic: !!font.italic,
    size: font.size,
    lower: !!font.lowerOnly || (!!font.lower && Math.random() < 0.35),
    paper,
    ink: pick(paper.inks),
    effect,
    photo: pick(PHOTOS),
    clip: paperClip(),
    rotate: rand(-9, 9),
    shiftY: rand(-7, 7),
    tape: Math.random() < 0.22,
    tapeAngle: rand(-14, 14),
    boilDelay: rand(0, 0.5),
  };
}
