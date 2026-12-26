import type { ReactNode } from "react";

// Little cartoon people for the event stickers: round white head, dot eyes, a coat, stick legs.
// Each one has a hairstyle, an expression, an action (which drives how the arms, legs and body move
// in eventsVox.css) and an optional prop held in the right hand.

export type Hair = "short" | "cap" | "bun" | "long" | "curly" | "beret" | "grad" | "bald" | "spiky" | "quiff" | "fedora" | "braid";
export type Face = "happy" | "laugh" | "shout" | "wow" | "cool" | "focus" | "sing" | "wink" | "worried";
export type Action = "wave" | "cheer" | "dance" | "point" | "camera" | "mic" | "pitch" | "laugh" | "clap" | "run" | "think" | "blind" | "paint" | "type" | "lift";
export type Prop = "camera" | "mic" | "megaphone" | "sign" | "brush" | "trophy" | "popcorn" | "map" | "magnifier" | "remote" | "clapper" | "laptop" | "mask" | "money" | "phone";
export type Extra = "glasses" | "beard" | "mustache" | "headphones" | "blindfold" | "shades" | "stubble" | "bindi" | "sideburns";

export type CharacterDef = {
  hair: Hair;
  hairColor?: string;
  face: Face;
  action: Action;
  coat: string;
  pattern?: "stripes" | "tie" | "dots" | "zip" | "scarf";
  prop?: Prop;
  extra?: Extra[];
  signText?: string;
  skin?: string;
};

const K = "#15130f";
const line = { stroke: K, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// The right arm's resting angle for each action, so a held prop can be drawn upright.
const ARM_R: Partial<Record<Action, number>> = { wave: -140, cheer: -150, point: -100, mic: -150, pitch: -105, paint: -95, think: 152, lift: -160, type: 40, run: 0, blind: -80, dance: -120 };

function hairShape(h: Hair, c: string): ReactNode {
  switch (h) {
    case "short":
      return <path d="M34 46Q34 20 60 20T86 46Q80 33 62 33 44 31 34 46Z" fill={c} {...line} />;
    case "spiky":
      return <path d="M34 46 32 28 42 32 44 18 54 26 60 14 66 26 76 18 78 32 88 28 86 46Q76 34 60 34T34 46Z" fill={c} {...line} />;
    case "cap":
      return (
        <>
          <path d="M34 44Q34 20 60 20T86 44Z" fill={c} {...line} />
          <path d="M84 40 102 44 86 46Z" fill={c} {...line} />
          <circle cx="60" cy="21" r="2.5" fill={K} />
        </>
      );
    case "bun":
      return (
        <>
          <circle cx="60" cy="18" r="9" fill={c} {...line} />
          <path d="M34 48Q34 22 60 22T86 48Q78 34 60 34 44 34 34 48Z" fill={c} {...line} />
        </>
      );
    case "long":
      return <path d="M32 74Q28 44 36 32 46 18 62 20 84 22 88 44 92 62 88 74L80 72Q84 50 76 38 64 34 50 38 40 44 40 72Z" fill={c} {...line} />;
    case "curly":
      return (
        <g fill={c} {...line}>
          {[[38, 36], [46, 26], [58, 22], [70, 24], [80, 32], [85, 44], [35, 47]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="9" />
          ))}
        </g>
      );
    case "beret":
      return (
        <>
          <path d="M34 42Q30 24 54 20 82 16 90 32 88 40 34 42Z" fill={c} {...line} />
          <path d="M60 18v-5" {...line} />
        </>
      );
    case "grad":
      return (
        <>
          <path d="M38 40Q38 26 60 26T82 40Z" fill={K} {...line} />
          <path d="M60 10 96 22 60 34 24 22Z" fill={K} {...line} />
          <path d="M88 25v18" stroke="#ffd21f" strokeWidth="3" />
          <circle cx="88" cy="45" r="3.5" fill="#ffd21f" />
        </>
      );
    case "quiff":
      return <path d="M34 46Q32 26 48 20 56 8 78 10 92 14 84 22 90 30 86 46 80 30 60 30 44 32 34 46Z" fill={c} {...line} />;
    case "fedora":
      return (
        <>
          <path d="M40 32Q40 12 60 12T80 32Z" fill={c} {...line} />
          <path d="M40 28h40v5H40Z" fill="#e8e2d0" />
          <path d="M28 36Q60 24 94 34 60 38 28 36Z" fill={c} {...line} />
        </>
      );
    case "braid":
      return (
        <>
          <path d="M34 46Q34 20 60 20T86 46Q78 32 60 32 44 32 34 46Z" fill={c} {...line} />
          <path className="ch-braid" d="M84 40q10 10 4 22 8 8 2 20" fill="none" stroke={c} strokeWidth="9" strokeLinecap="round" />
          <circle cx="90" cy="84" r="4" fill="#e5392b" />
        </>
      );
    case "bald":
      return <path d="M35 52Q34 42 38 40M85 52Q86 42 82 40" stroke={c} strokeWidth="6" strokeLinecap="round" fill="none" />;
  }
}

function faceShape(f: Face): ReactNode {
  const dotEyes = (
    <g className="ch-eyes">
      <ellipse cx="51" cy="48" rx="2.6" ry="3.4" fill={K} />
      <ellipse cx="69" cy="48" rx="2.6" ry="3.4" fill={K} />
    </g>
  );
  switch (f) {
    case "happy":
      return (
        <>
          {dotEyes}
          <path d="M46 40l9 1M65 41l9-1" {...line} strokeWidth={2.2} />
          <path d="M50 58Q60 68 70 58" fill="none" {...line} />
          <circle cx="44" cy="58" r="3.5" fill="#f2a7a0" opacity=".8" />
          <circle cx="76" cy="58" r="3.5" fill="#f2a7a0" opacity=".8" />
        </>
      );
    case "laugh":
      return (
        <>
          <path d="M46 49q5-6 10 0M64 49q5-6 10 0" fill="none" {...line} />
          <path className="ch-mouth" d="M47 57h26q-2 14-13 14T47 57Z" fill={K} {...line} />
          <path d="M53 66q7 4 14 0" fill="#e5392b" />
          <path className="ch-tear" d="M42 52q-3 6 0 8 3-2 0-8Z" fill="#6fb3ff" />
        </>
      );
    case "shout":
      return (
        <>
          {dotEyes}
          <path d="M45 40l10 4M75 40l-10 4" {...line} strokeWidth={2.6} />
          <ellipse className="ch-mouth" cx="60" cy="62" rx="8" ry="7" fill={K} {...line} />
        </>
      );
    case "wow":
      return (
        <>
          <g className="ch-eyes">
            <circle cx="51" cy="47" r="5" fill="#fff" {...line} strokeWidth={2.2} />
            <circle cx="69" cy="47" r="5" fill="#fff" {...line} strokeWidth={2.2} />
            <circle cx="51" cy="48" r="2.2" fill={K} />
            <circle cx="69" cy="48" r="2.2" fill={K} />
          </g>
          <path d="M45 37q6-4 11 0M64 37q6-4 11 0" fill="none" {...line} strokeWidth={2.2} />
          <ellipse className="ch-mouth" cx="60" cy="63" rx="4.5" ry="5.5" fill={K} />
        </>
      );
    case "cool":
      return (
        <>
          <path d="M42 44h36v6q-2 6-8 6t-8-6h-4q-2 6-8 6t-8-6Z" fill={K} />
          <path d="M51 61q8 4 15-2" fill="none" {...line} />
        </>
      );
    case "focus":
      return (
        <>
          <path d="M47 48h8" {...line} />
          <ellipse cx="69" cy="48" rx="2.6" ry="3.4" fill={K} />
          <path d="M46 42l9 2M65 44l9-3" {...line} strokeWidth={2.2} />
          <path d="M53 61h12" {...line} />
        </>
      );
    case "sing":
      return (
        <>
          <path d="M46 47q5 4 10 0M64 47q5 4 10 0" fill="none" {...line} />
          <ellipse className="ch-mouth" cx="60" cy="61" rx="6" ry="6" fill={K} />
          <circle cx="44" cy="56" r="3.5" fill="#f2a7a0" opacity=".8" />
          <circle cx="76" cy="56" r="3.5" fill="#f2a7a0" opacity=".8" />
        </>
      );
    case "wink":
      return (
        <>
          <ellipse cx="51" cy="48" rx="2.6" ry="3.4" fill={K} />
          <path d="M64 48q5-4 10 0" fill="none" {...line} />
          <path d="M49 58q11 9 22-2" fill="none" {...line} />
        </>
      );
    case "worried":
      return (
        <>
          {dotEyes}
          <path d="M46 42l9-2M65 40l9 2" {...line} strokeWidth={2.2} />
          <path className="ch-mouth" d="M50 63q3-4 5 0t5 0 5 0 5 0" fill="none" {...line} strokeWidth={2.4} />
          <path className="ch-sweat" d="M84 36q-4 6 0 8 4-2 0-8Z" fill="#6fb3ff" />
        </>
      );
  }
}

function extraShape(e: Extra): ReactNode {
  switch (e) {
    case "glasses":
      return (
        <g fill="none" {...line} strokeWidth={2.2}>
          <circle cx="51" cy="48" r="7" />
          <circle cx="69" cy="48" r="7" />
          <path d="M58 48h4" />
        </g>
      );
    case "shades":
      return <path d="M42 43h36v6q-2 7-8 7t-8-7h-4q-2 7-8 7t-8-7Z" fill={K} />;
    case "beard":
      return <path d="M38 56q4 22 22 22t22-22q-6 8-22 8T38 56Z" fill="#5a3b26" {...line} strokeWidth={2.2} />;
    case "mustache":
      return <path className="ch-stache" d="M60 56c-4-5-11-5-14 1-3 4-6 4-8 2 1 7 9 9 14 6 4-2 6-5 8-8 2 3 4 6 8 8 5 3 13 1 14-6-2 2-5 2-8-2-3-6-10-6-14-1Z" fill={K} />;
    case "headphones":
      return (
        <>
          <path d="M34 50Q34 18 60 18T86 50" fill="none" stroke={K} strokeWidth="5" />
          <rect x="28" y="44" width="10" height="16" rx="4" fill="#e5392b" {...line} />
          <rect x="82" y="44" width="10" height="16" rx="4" fill="#e5392b" {...line} />
        </>
      );
    case "stubble":
      return <path d="M40 58q2 18 20 18t20-18q-4 10-20 10T40 58Z" fill="#3a2a20" opacity=".55" />;
    case "bindi":
      return <circle cx="60" cy="38" r="2.2" fill="#e5392b" />;
    case "sideburns":
      return <path d="M35 46v14l4 2V44ZM85 46v14l-4 2V44Z" fill="#2a1e16" />;
    case "blindfold":
      return (
        <>
          <path d="M34 42q26-6 52 0v10q-26-6-52 0Z" fill={K} {...line} strokeWidth={2} />
          <path d="M86 46q8 2 8 12M86 48q10-2 12 8" stroke={K} strokeWidth="3" fill="none" />
        </>
      );
  }
}

// Props in the right hand, drawn at the hand (84,124) and turned so they read upright.
function propShape(p: Prop, text?: string): ReactNode {
  switch (p) {
    case "camera":
      return (
        <g transform="translate(-14 -14)">
          <rect x="0" y="6" width="30" height="20" rx="3" fill={K} {...line} />
          <rect x="8" y="1" width="10" height="6" fill={K} />
          <circle cx="15" cy="16" r="7" fill="#cfe2f7" {...line} strokeWidth={2} />
          <rect className="ch-flash" x="22" y="8" width="5" height="4" fill="#ffd21f" />
        </g>
      );
    case "mic":
      return (
        <g>
          <path d="M0 0v18" stroke={K} strokeWidth="5" strokeLinecap="round" />
          <circle cx="0" cy="-6" r="7" fill="#9aa3ad" {...line} />
        </g>
      );
    case "megaphone":
      return <path d="M-4 -6h8l18-10v32L4 6h-8Z" fill="#e5392b" {...line} />;
    case "sign":
      return (
        <g>
          <path d="M0 -4v22" stroke="#8a5a3c" strokeWidth="4" />
          <rect x="-22" y="-30" width="44" height="26" fill="#ffd21f" {...line} />
          <text x="0" y="-12" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="12" fill={K}>{text}</text>
        </g>
      );
    case "brush":
      return (
        <g>
          <path d="M0 10V-14" stroke="#8a5a3c" strokeWidth="5" strokeLinecap="round" />
          <path d="M-5 -14h10l-2 -10h-6Z" fill="#e5392b" {...line} />
        </g>
      );
    case "trophy":
      return (
        <g transform="translate(0 -16)">
          <path d="M-12 -12h24v10q0 12-12 12t-12-12Z" fill="#ffd21f" {...line} />
          <path d="M-4 10h8v6h-8Z" fill="#ffd21f" {...line} />
          <rect x="-10" y="16" width="20" height="6" fill={K} />
        </g>
      );
    case "popcorn":
      return (
        <g transform="translate(0 -12)">
          <circle cx="-6" cy="-8" r="6" fill="#fff8ea" {...line} />
          <circle cx="6" cy="-9" r="6" fill="#fff8ea" {...line} />
          <path d="M-12 -4h24l-4 22h-16Z" fill="#fff8ea" {...line} />
          <path d="M-6 -4l2 22M6 -4l-2 22" stroke="#e5392b" strokeWidth="4" />
        </g>
      );
    case "map":
      return (
        <g transform="translate(0 -14)">
          <path d="M-18 -12l12-4 12 4 12-4v26l-12 4-12-4-12 4Z" fill="#f3e6c4" {...line} />
          <path d="M-14 6q8-14 14-4t12-10" fill="none" stroke="#e5392b" strokeWidth="2.5" strokeDasharray="3 3" />
        </g>
      );
    case "magnifier":
      return (
        <g>
          <path d="M0 0 10 14" stroke={K} strokeWidth="6" strokeLinecap="round" />
          <circle cx="-6" cy="-9" r="11" fill="#cfe2f7" {...line} />
        </g>
      );
    case "remote":
      return (
        <g transform="translate(-6 -22)">
          <rect x="0" y="0" width="12" height="28" rx="4" fill="#2b2b2b" {...line} />
          <circle cx="6" cy="6" r="2.5" fill="#e5392b" />
          <path className="ch-zap" d="M6 -4v-6M0 -3l-3 -5M12 -3l3 -5" stroke="#ffd21f" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case "clapper":
      return (
        <g transform="translate(-14 -16)">
          <rect x="0" y="10" width="28" height="18" fill={K} {...line} />
          <g className="ch-clap">
            <path d="M0 10 26 2l2 6-26 8Z" fill="#fff8ea" {...line} strokeWidth={2} />
          </g>
        </g>
      );
    case "mask":
      return (
        <g transform="translate(0 -12)">
          <path d="M-12 -10q12-4 24 0-1 18-12 22-11-4-12-22Z" fill="#ffd21f" {...line} />
          <path d="M-6 -2l3 1M3 -1l3-1M-5 6q5 4 10 0" {...line} strokeWidth={2} fill="none" />
        </g>
      );
    case "money":
      return (
        <g transform="translate(0 -14)">
          <path d="M-6 -14h12l-3 6h-6Z" fill="#3aa357" {...line} />
          <path d="M-4 -8c-10 6-12 16-8 22 3 5 21 5 24 0 4-6 2-16-8-22Z" fill="#3aa357" {...line} />
          <text x="0" y="10" textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight="700" fontSize="14" fill="#fff8ea">₹</text>
        </g>
      );
    case "phone":
      return <rect x="-6" y="-20" width="12" height="20" rx="2" fill={K} {...line} />;
    case "laptop":
      return null; // drawn on the body instead
  }
}

export function Character({ def }: { def: CharacterDef }) {
  const hc = def.hairColor || "#2a1e16";
  const skin = def.skin || "#fffdf8";
  const armR = ARM_R[def.action] ?? 0;
  const prop = def.prop && def.prop !== "laptop" && def.action !== "camera" ? def.prop : null;
  const sleeve = (
    <>
      <path d="M0 0 6 38" stroke={K} strokeWidth="11" strokeLinecap="round" />
      <path d="M0 0 6 38" stroke={def.coat} strokeWidth="6" strokeLinecap="round" />
    </>
  );
    const parts = (
    <>
      <g className="ch-leg ch-leg--l">
        <path d="M52 138 49 186" stroke={K} strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="45" cy="190" rx="9" ry="5" fill="#5a3b26" {...line} strokeWidth={2} />
      </g>
      <g className="ch-leg ch-leg--r">
        <path d="M68 138 71 186" stroke={K} strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="75" cy="190" rx="9" ry="5" fill="#5a3b26" {...line} strokeWidth={2} />
      </g>
      <g className="ch-body">
        <path d="M41 84Q60 74 79 84L83 142Q60 149 37 142Z" fill={def.coat} {...line} />
        {def.pattern === "stripes" && <path d="M39 100h42M38 114h44M38 128h45" stroke="#fff8ea" strokeWidth="4" />}
        {def.pattern === "tie" && <path d="M56 80h8l-2 6 3 24-5 6-5-6 3-24Z" fill="#e5392b" {...line} strokeWidth={2} />}
        {def.pattern === "dots" && <g fill="#fff8ea">{[[50, 98], [66, 104], [56, 118], [72, 124], [46, 128]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.8" />)}</g>}
        {def.pattern === "zip" && <path d="M60 80v62" stroke={K} strokeWidth="2" strokeDasharray="3 2" />}
        {def.pattern === "scarf" && <path d="M44 80q16 10 32 0v8q-16 8-32 0ZM66 86l4 22h-8Z" fill="#e5392b" {...line} strokeWidth={2} />}
        {def.prop === "laptop" && (
          <g className="ch-laptop">
            <path d="M34 108h52l-4-26H38Z" fill="#9aa3ad" {...line} />
            <circle cx="60" cy="95" r="4" fill="#fff8ea" />
            <rect x="28" y="108" width="64" height="6" fill={K} {...line} />
          </g>
        )}
        <g className="ch-arm ch-arm--l">
          <g transform="translate(42 86) scale(-1 1)">{sleeve}</g>
          <circle cx="36" cy="124" r="5.5" fill={skin} {...line} strokeWidth={2.4} />
        </g>
        <g className="ch-arm ch-arm--r">
          <g transform="translate(78 86)">{sleeve}</g>
          {prop && <g transform={`translate(84 124) rotate(${-armR})`}>{propShape(prop, def.signText)}</g>}
          <circle cx="84" cy="124" r="5.5" fill={skin} {...line} strokeWidth={2.4} />
        </g>
        <g className="ch-head">
          <path d="M55 72h10v10H55Z" fill={skin} {...line} strokeWidth={2} />
          {def.hair === "long" && hairShape("long", hc)}
          <circle cx="60" cy="48" r="26" fill={skin} {...line} />
          {faceShape(def.face)}
          {(def.extra || []).map((e) => <g key={e}>{extraShape(e)}</g>)}
          {def.hair !== "long" && hairShape(def.hair, hc)}
          {def.action === "camera" && (
            <g className="ch-cam" transform="translate(46 36)">
              <rect x="0" y="6" width="34" height="22" rx="3" fill={K} {...line} />
              <rect x="10" y="1" width="12" height="6" fill={K} />
              <circle cx="14" cy="17" r="8" fill="#cfe2f7" {...line} strokeWidth={2} />
              <rect className="ch-flash" x="26" y="9" width="5" height="4" fill="#ffd21f" />
            </g>
          )}
        </g>
      </g>
    </>
  );
  return (
    <svg viewBox="0 0 120 210" className={`ch ch--${def.action} ch--face-${def.face}`} overflow="visible">
      <ellipse className="ch-shadow" cx="60" cy="202" rx="28" ry="4.5" fill="rgba(20,15,10,.18)" />
      {/* a white copy behind gives the cut-out sticker edge without costly CSS filters */}
      <g className="ch-halo">{parts}</g>
      {parts}
    </svg>
  );
}
