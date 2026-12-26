import type { CSSProperties } from "react";
import { ICONS } from "./stickerArt";
import { Character, type CharacterDef } from "./Character";
import eventsData from "@/data/events.json";

export type EventItem = {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  poster: string;
  color: string;
  galleryImages?: string[];
  date?: string;
  participants?: string;
  row?: string;
};

export const EVENTS = eventsData as EventItem[];

// The originals are camera-sized (up to 8192px); decoding those for 100px prints froze scrolling.
// public/Events-vox/t holds small copies: "md" (640px) for posters, "sm" (420px) for photos.
export function small(src: string, size: "sm" | "md" = "sm") {
  const slug = src.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return `/Events-vox/t/${slug}-${size}.webp`;
}

// How a sticker moves. Each one is a CSS animation in eventsVox.css (.sk--<anim>).
type Anim =
  | "dance" | "sway" | "bob" | "spin" | "swim" | "shake" | "talk" | "cheer" | "pop"
  | "swing" | "twirl" | "flicker" | "tick" | "scan" | "float" | "click";

export type StickerDef =
  | { kind: "art"; icon: keyof typeof ICONS; text?: string; anim: Anim; size: number }
  | { kind: "photo"; src: string; anim: Anim; size: number } // cut-out of a real event photo
  | { kind: "pin"; src: string; anim: Anim; size: number } // a small pinned print (poster / photo)
  | { kind: "screen"; src: string; anim: Anim; size: number } // a photo playing on a little TV
  | { kind: "char"; def: CharacterDef; anim: Anim; size: number }; // a cartoon person doing the event's thing

export type EventVox = { side: StickerDef[]; top: StickerDef[]; bottom?: StickerDef[] };

const cut = (name: string) => `/Events-vox/${name}.webp`;
const art = (icon: keyof typeof ICONS, anim: Anim, size: number, text?: string): StickerDef => ({ kind: "art", icon, anim, size, text });
const who = (def: CharacterDef, size = 236): StickerDef => ({ kind: "char", def, anim: "bob", size });
// a real cut-out: people lifted from the event's own poster or photos (public/Events-vox)
const pic = (name: string, size: number, anim: Anim = "bob"): StickerDef => ({ kind: "photo", src: cut(name), anim, size });
const tv = (src: string, size = 108): StickerDef => ({ kind: "screen", src, anim: "flicker", size });

// Coat colours from the site's paper palette
const YEL = "#ffd21f", RED = "#e5392b", BLU = "#2457d6", PNK = "#e9a3a0", GRN = "#3aa357", BRN = "#8a5a3c", BLK = "#2b2b2b", CRM = "#d9cdb0", PUR = "#7a3fd0";

// Each event: the people of the event in the side column — cut out of its poster (film leads,
// performers) or its photos (presenters, crowds) where there are any, cartoon characters where there
// aren't — plus drawn objects in strips above and below its write-up.
export const EVENT_VOX: Record<string, EventVox> = {
  "1": {
    side: [
      who({ hair: "grad", face: "happy", action: "wave", coat: BLU, pattern: "tie" }),
      who({ hair: "long", hairColor: "#4a2c1a", face: "wow", action: "cheer", coat: PNK, pattern: "dots", prop: "phone" }, 214),
    ],
    top: [art("bubble", "pop", 110, "HELLO AGAIN!"), tv(small("/uploads/file-1767280160816-27775492.webp"), 112), art("star", "spin", 46)],
    bottom: [art("bubble", "sway", 96, "MISSED U!"), art("star", "pop", 40)],
  },

  "2": {
    side: [pic("cam-crew", 230, "sway"), pic("cam-hand", 170, "shake")],
    top: [art("rec", "flicker", 92), art("burst", "pop", 80, "CLICK!"), art("camera", "bob", 72)],
    bottom: [who({ hair: "cap", hairColor: RED, face: "focus", action: "camera", coat: BRN, pattern: "zip" }, 160), art("magnifier", "scan", 66)],
  },

  "3": {
    side: [pic("shark-pitch", 240, "talk"), pic("shark-hands", 220, "sway")],
    top: [art("fin", "swim", 104), art("money", "bob", 70), art("ticket", "sway", 100, "40 CR")],
    bottom: [who({ hair: "short", face: "cool", action: "pitch", coat: BLU, pattern: "tie", prop: "sign", signText: "₹40 CR" }, 160), art("burst", "pop", 82, "PITCH!")],
  },

  "4": {
    // the poster's film-frame stars, and the winning memes' faces
    side: [pic("cm-gatsby", 200, "sway"), pic("cm-leo", 230, "bob")],
    top: [art("burst", "pop", 86, "LOL"), pic("cm-alien", 118, "shake"), art("bubble", "sway", 104, "ME WHEN...")],
    bottom: [pic("cm-robot", 120, "twirl"), who({ hair: "spiky", face: "laugh", action: "laugh", coat: YEL, pattern: "stripes" }, 160)],
  },

  "5": {
    side: [
      who({ hair: "curly", face: "focus", action: "think", coat: PUR, prop: "magnifier", extra: ["glasses"] }),
      who({ hair: "long", hairColor: "#1f1410", face: "wow", action: "cheer", coat: GRN, pattern: "scarf" }, 214),
    ],
    top: [tv(cut("cv-guest")), art("planet", "spin", 92), art("star", "pop", 40)],
    bottom: [art("bubble", "pop", 92, "GOT IT!")],
  },

  "6": {
    side: [
      who({ hair: "beret", hairColor: RED, face: "happy", action: "paint", coat: CRM, prop: "brush", pattern: "dots" }),
      who({ hair: "short", face: "wow", action: "type", coat: BLU, prop: "laptop", extra: ["glasses"] }, 214),
    ],
    top: [art("resolve", "bob", 86), art("gradepanel", "sway", 128), tv(small("/Events 2k25-26/Event 6 - Colour Grading/WhatsApp Image 2025-10-28 at 20.46.52.webp"), 104)],
    bottom: [art("swatch", "bob", 70), art("burst", "pop", 82, "GRADE!")],
  },


  "7": {
    // the poster's "CINEMA?" collage head
    side: [pic("sf-head", 250, "sway"), who({ hair: "beret", hairColor: BLK, face: "shout", action: "point", coat: RED, prop: "megaphone", extra: ["shades"] }, 214)],
    top: [art("burst", "pop", 92, "ACTION!"), art("reel", "spin", 82), art("clapper", "bob", 76)],
    bottom: [who({ hair: "cap", hairColor: BLU, face: "happy", action: "lift", coat: YEL, prop: "clapper" }, 150), art("star", "spin", 40)],
  },

  "8": {
    // Meesaya Murukku (2017): Hiphop Tamizha Adhi and Aathmika, cut from the screening poster,
    // and the crowd's selfie from the night
    side: [pic("mm-hero", 250, "sway"), pic("mm-pair", 230, "bob")],
    top: [art("mustache", "twirl", 92), art("ticket", "sway", 108, "ADMIT ALL"), art("notes", "float", 70)],
    bottom: [pic("mm-selfie", 170, "cheer"), art("burst", "pop", 84, "WHISTLE!")],
  },


  "9": {
    side: [
      who({ hair: "beret", hairColor: BLU, face: "focus", action: "paint", coat: BLK, prop: "brush", pattern: "scarf" }),
      who({ hair: "bun", hairColor: "#3b2416", face: "happy", action: "lift", coat: PNK, prop: "trophy" }, 214),
    ],
    top: [
      { kind: "pin", src: small("/Events 2k25-26/Event 9 - Poster Reimagined/2.webp"), anim: "swing", size: 110 },
      art("trophy", "bob", 76),
      { kind: "pin", src: small("/Events 2k25-26/Event 9 - Poster Reimagined/4.webp"), anim: "swing", size: 96 },
    ],
  },
  "10": {
    // Retrograde's "old vs new" poster stars, and the night's own singer
    side: [pic("rg-freddie", 260, "dance"), pic("rg-elvis", 220, "sway")],
    top: [art("vinyl", "spin", 88), pic("rg-mj", 130, "shake"), art("notes", "float", 82)],
    bottom: [pic("retro-singer", 190, "sway"), pic("rg-rocker", 140, "bob"), art("burst", "pop", 86, "ENCORE!")],
  },


  "11": {
    side: [
      who({ hair: "short", face: "focus", action: "type", coat: BLK, prop: "laptop", extra: ["headphones"] }),
      who({ hair: "curly", hairColor: "#24160e", face: "happy", action: "point", coat: GRN, pattern: "zip" }, 214),
    ],
    top: [art("resolve", "bob", 82), art("timeline", "sway", 128), art("scissors", "click", 70)],
    bottom: [art("play", "pop", 56), art("filmstrip", "sway", 104)],
  },

  "12": {
    side: [
      who({ hair: "short", face: "happy", action: "mic", coat: RED, prop: "mic", pattern: "tie" }),
      who({ hair: "bun", hairColor: "#24160e", face: "wow", action: "clap", coat: YEL, pattern: "dots" }, 214),
    ],
    top: [art("curtain", "sway", 104), art("burst", "pop", 104, "OPENING NIGHT"), art("spotlight", "swing", 82)],
    bottom: [art("star", "spin", 40), art("star", "pop", 30)],
  },
  "13": {
    side: [pic("shark2-gesture", 220, "talk"), pic("shark2-pair", 240, "sway")],
    top: [art("fin", "swim", 108, "2.0"), art("burst", "pop", 86, "SOLD!"), art("money", "bob", 66)],
    bottom: [pic("shark2-talk", 160, "bob"), who({ hair: "bald", hairColor: "#555", face: "happy", action: "lift", coat: BLK, prop: "money", extra: ["shades"] }, 150)],
  },

  "14": {
    side: [pic("gs-vr", 230, "sway"), who({ hair: "beret", hairColor: BLK, face: "wink", action: "point", coat: BLU, extra: ["glasses"] }, 214)],
    top: [art("tv", "flicker", 96, "?"), art("bubble", "sway", 104, "GUESS IT!")],
    bottom: [who({ hair: "short", face: "worried", action: "blind", coat: YEL, extra: ["blindfold"] }, 150), art("burst", "pop", 76, "BINGO!")],
  },

  "15": {
    side: [
      who({ hair: "curly", hairColor: RED, face: "shout", action: "dance", coat: PUR, prop: "mask" }),
      who({ hair: "short", face: "cool", action: "point", coat: BLK, prop: "remote", pattern: "tie" }, 214),
    ],
    top: [art("tv", "flicker", 96), art("masks", "sway", 92), art("burst", "pop", 76, "SWITCH!")],
  },
  "16": {
    side: [
      who({ hair: "cap", hairColor: GRN, face: "happy", action: "run", coat: RED, prop: "map", pattern: "zip" }),
      who({ hair: "long", hairColor: "#2a1a10", face: "focus", action: "run", coat: BLU, prop: "magnifier" }, 214),
    ],
    top: [art("map", "sway", 96), art("stopwatch", "tick", 80), art("check", "pop", 74, "DONE")],
  },
};

// Each sticker gets its own timing so nothing moves in lockstep.
function seed(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function Sticker({ def, i, salt = 0 }: { def: StickerDef; i: number; salt?: number }) {
  const r = seed(i, salt);
  const style = {
    "--sz": `${def.size}px`,
    "--d": `${(-r * 4).toFixed(2)}s`,
    "--tilt": `${((r - 0.5) * 16).toFixed(1)}deg`,
    "--look": `${(6 + r * 5).toFixed(1)}s`,
  } as CSSProperties;
  const cls = `sk sk--${def.anim} sk--${def.kind}`;
  if (def.kind === "art") {
    const Icon = ICONS[def.icon];
    return (
      <span className={`${cls} sk--icon-${String(def.icon)}`} style={style} aria-hidden="true">
        <span className="sk__move">
          <svg viewBox="0 0 100 100" className="sk__art">
            <g className="sk-halo">{Icon({ text: def.text })}</g>
            {Icon({ text: def.text })}
          </svg>
        </span>
      </span>
    );
  }
  if (def.kind === "char") {
    return (
      <span className={cls} style={style} aria-hidden="true">
        <span className="sk__move">
          <span className="sk__art">
            <Character def={def.def} />
          </span>
        </span>
      </span>
    );
  }
  if (def.kind === "screen") {
    const Tv = ICONS.tv;
    return (
      <span className={cls} style={style} aria-hidden="true">
        <span className="sk__move">
          <svg viewBox="0 0 100 100" className="sk__art">{Tv({})}</svg>
          <span className="sk__screen">
            <img src={def.src} alt="" loading="lazy" decoding="async" />
          </span>
        </span>
      </span>
    );
  }
  return (
    <span className={cls} style={style} aria-hidden="true">
      <span className="sk__move">
        {def.kind === "pin" && <i className="sk__pinhead" />}
        <img className="sk__img" src={def.src} alt="" loading="lazy" decoding="async" />
      </span>
    </span>
  );
}

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
export function formatDate(d?: string) {
  if (!d) return "";
  const [y, m, day] = d.split("-").map(Number);
  return `${day} ${MONTHS[m - 1]} ${y}`;
}
