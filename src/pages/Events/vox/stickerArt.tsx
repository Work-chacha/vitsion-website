import type { ReactNode } from "react";

// Hand-drawn Vox-style sticker art. Every icon is drawn in a 100×100 box with a thick ink line and flat
// paper colours; the white "cut-out" edge and shadow are added in CSS. Parts that move on their own
// (a clapper arm, a vinyl, notes) carry a class the stylesheet animates.

const K = "#15130f"; // ink
const Y = "var(--sk-a, #ffd21f)";
const R = "var(--sk-b, #e5392b)";
const B = "var(--sk-c, #2457d6)";
const C = "#efe7d4";
const P = "#e9a3a0";
const G = "#3aa357";
const ink = { stroke: K, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const burst = "50,4 58,30 84,16 72,42 97,50 72,58 84,84 58,70 50,96 42,70 16,84 28,58 3,50 28,42 16,16 42,30";

export type IconProps = { text?: string };

export const ICONS: Record<string, (p: IconProps) => ReactNode> = {
  gradcap: () => (
    <>
      <path d="M50 18 94 38 50 58 6 38Z" fill={K} {...ink} />
      <path d="M26 48v20c0 8 48 8 48 0V48L50 58Z" fill={B} {...ink} />
      <path d="M82 42v26" {...ink} fill="none" />
      <circle cx="82" cy="72" r="6" fill={Y} {...ink} />
    </>
  ),
  laptop: () => (
    <>
      <rect x="16" y="18" width="68" height="46" rx="4" fill={C} {...ink} />
      <rect x="22" y="24" width="27" height="17" fill={B} />
      <rect x="51" y="24" width="27" height="17" fill={P} />
      <rect x="22" y="43" width="27" height="15" fill={Y} />
      <rect x="51" y="43" width="27" height="15" fill={G} />
      <path d="M6 72h88l-6 10H12Z" fill={K} {...ink} />
    </>
  ),
  bubble: ({ text = "HELLO!" }) => (
    <>
      <path d="M8 14h84v52H44L26 86l4-20H8Z" fill="#fff8ea" {...ink} />
      <text x="50" y="47" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize={text.length > 9 ? 13 : 18} fill={K}>
        {text}
      </text>
    </>
  ),
  camera: () => (
    <>
      <path d="M10 32h22l7-10h22l7 10h22v48H10Z" fill={K} {...ink} />
      <circle cx="50" cy="56" r="19" fill={C} {...ink} />
      <circle cx="50" cy="56" r="10" fill={B} {...ink} />
      <rect className="sk-flash" x="70" y="38" width="12" height="7" fill={Y} />
    </>
  ),
  rec: () => (
    <>
      <rect x="6" y="28" width="88" height="44" rx="6" fill={K} />
      <circle className="sk-blink" cx="26" cy="50" r="10" fill={R} />
      <text x="62" y="60" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="26" fill="#fff8ea">REC</text>
    </>
  ),
  fin: ({ text }) => (
    <>
      <path d="M4 78c10-6 20-6 30 0s20 6 30 0 20-6 32 0" fill="none" stroke={B} strokeWidth="6" strokeLinecap="round" />
      <path d="M22 72C34 50 50 28 76 14c-6 20-6 40 4 58Z" fill="#8a97a8" {...ink} />
      {text && <text x="56" y="62" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="17" fill="#fff8ea">{text}</text>}
    </>
  ),
  money: () => (
    <>
      <path d="M36 20h28l-6 12H42Z" fill={G} {...ink} />
      <path d="M42 32C20 44 12 62 16 76c4 12 64 12 68 0 4-14-4-32-26-44Z" fill={G} {...ink} />
      <text x="50" y="74" textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight="700" fontSize="30" fill="#fff8ea">₹</text>
    </>
  ),
  ticket: ({ text = "ADMIT ONE" }) => (
    <>
      <path d="M6 28h88v14a8 8 0 0 0 0 16v14H6V58a8 8 0 0 0 0-16Z" fill={Y} {...ink} />
      <path d="M28 30v40" stroke={K} strokeWidth="3" strokeDasharray="4 5" />
      <text x="62" y="56" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize={text.length > 6 ? 13 : 20} fill={K}>{text}</text>
    </>
  ),
  laugh: () => (
    <>
      <circle cx="50" cy="50" r="40" fill={Y} {...ink} />
      <path d="M28 40q8-8 14 0M58 40q8-8 14 0" fill="none" {...ink} />
      <path d="M26 54h48q-4 26-24 26T26 54Z" fill={K} {...ink} />
      <path d="M34 66q16 10 32 0" fill={R} />
      <path className="sk-tear" d="M16 44q-6 10 0 14 6-4 0-14Z" fill={B} />
    </>
  ),
  burst: ({ text = "WOW!" }) => (
    <>
      <polygon points={burst} fill={R} {...ink} />
      <text x="50" y={text.length > 7 ? 55 : 59} textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize={text.length > 9 ? 12 : text.length > 6 ? 15 : 22} fill="#fff8ea">
        {text}
      </text>
    </>
  ),
  popcorn: () => (
    <>
      <g className="sk-pop">
        <circle cx="34" cy="26" r="10" fill="#fff8ea" {...ink} />
        <circle cx="52" cy="20" r="11" fill="#fff8ea" {...ink} />
        <circle cx="68" cy="28" r="10" fill="#fff8ea" {...ink} />
      </g>
      <path d="M20 34h60l-8 58H28Z" fill="#fff8ea" {...ink} />
      <path d="M33 34l3 58M50 34v58M67 34l-3 58" stroke={R} strokeWidth="7" />
      <path d="M20 34h60l-8 58H28Z" fill="none" {...ink} />
    </>
  ),
  planet: () => (
    <>
      <circle cx="50" cy="50" r="26" fill={B} {...ink} />
      <path d="M30 44q20-8 40 4M28 58q22 4 42-4" stroke={P} strokeWidth="5" fill="none" />
      <ellipse className="sk-ring" cx="50" cy="52" rx="46" ry="12" fill="none" stroke={Y} strokeWidth="6" transform="rotate(-18 50 52)" />
      <circle cx="50" cy="50" r="26" fill="none" {...ink} />
    </>
  ),
  star: () => <polygon points="50,6 62,38 96,38 68,58 79,92 50,72 21,92 32,58 4,38 38,38" fill={Y} {...ink} />,
  magnifier: () => (
    <>
      <path d="M62 62 90 90" stroke={K} strokeWidth="12" strokeLinecap="round" />
      <circle cx="42" cy="42" r="28" fill="#cfe2f7" {...ink} />
      <path d="M28 34q6-10 16-10" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
    </>
  ),
  wheel: () => (
    <>
      {[R, Y, G, B, "#7a3fd0", P].map((c, i) => (
        <path key={i} d={`M50 50 L${50 + 44 * Math.cos((i * Math.PI) / 3)} ${50 + 44 * Math.sin((i * Math.PI) / 3)} A44 44 0 0 1 ${50 + 44 * Math.cos(((i + 1) * Math.PI) / 3)} ${50 + 44 * Math.sin(((i + 1) * Math.PI) / 3)}Z`} fill={c} />
      ))}
      <circle cx="50" cy="50" r="44" fill="none" {...ink} />
      <circle cx="50" cy="50" r="12" fill="#fff8ea" {...ink} />
    </>
  ),
  brush: () => (
    <>
      <path className="sk-stroke" d="M8 86q20-12 40-4t44-6" stroke={R} strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M60 8 84 30 54 60 40 46Z" fill={Y} {...ink} />
      <path d="M40 46 54 60c-4 10-14 14-26 12 0-12 4-22 12-26Z" fill={K} {...ink} />
    </>
  ),
  swatch: () => (
    <>
      <rect x="8" y="24" width="28" height="56" fill={R} {...ink} transform="rotate(-10 22 52)" />
      <rect x="36" y="18" width="28" height="56" fill={Y} {...ink} />
      <rect x="64" y="24" width="28" height="56" fill={B} {...ink} transform="rotate(10 78 52)" />
    </>
  ),
  clapper: () => (
    <>
      <rect x="12" y="42" width="76" height="46" fill={K} {...ink} />
      <path d="M12 56h76" stroke="#fff8ea" strokeWidth="3" />
      <g className="sk-clap">
        <path d="M12 42 84 24l4 12-72 18Z" fill="#fff8ea" {...ink} />
        <path d="M26 39l10 10M44 34l10 10M62 30l10 10" stroke={K} strokeWidth="6" />
      </g>
      <text x="50" y="80" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="15" fill="#fff8ea">TAKE 1</text>
    </>
  ),
  reel: () => (
    <>
      <circle cx="50" cy="50" r="42" fill="#2a2a2a" {...ink} />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={50 + 22 * Math.cos((a * Math.PI) / 180)} cy={50 + 22 * Math.sin((a * Math.PI) / 180)} r="10" fill={C} />
      ))}
      <circle cx="50" cy="50" r="6" fill={Y} {...ink} />
    </>
  ),
  megaphone: () => (
    <>
      <path d="M14 40h14l44-22v64L28 60H14Z" fill={R} {...ink} />
      <path d="M28 60l6 22h10l-4-20" fill={C} {...ink} />
      <g className="sk-waves" fill="none" stroke={K} strokeWidth="4" strokeLinecap="round">
        <path d="M80 38q8 12 0 24" />
        <path d="M88 30q14 20 0 40" />
      </g>
    </>
  ),
  mustache: () => (
    <path d="M50 44c-8-10-22-10-30 2-6 8-12 10-18 6 2 14 18 20 30 14 8-4 14-10 18-16 4 6 10 12 18 16 12 6 28 0 30-14-6 4-12 2-18-6-8-12-22-12-30-2Z" fill={K} {...ink} />
  ),
  trophy: () => (
    <>
      <path d="M28 12h44v24c0 16-10 26-22 26S28 52 28 36Z" fill={Y} {...ink} />
      <path d="M28 20H14c0 14 6 20 16 20M72 20h14c0 14-6 20-16 20" fill="none" {...ink} />
      <path d="M44 62h12v12H44Z" fill={Y} {...ink} />
      <rect x="30" y="74" width="40" height="14" fill={K} {...ink} />
      <text x="50" y="42" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="20" fill={K}>1</text>
    </>
  ),
  vinyl: () => (
    <>
      <circle cx="50" cy="50" r="44" fill="#1c1c1c" {...ink} />
      <circle cx="50" cy="50" r="32" fill="none" stroke="#3b3b3b" strokeWidth="2" />
      <circle cx="50" cy="50" r="24" fill="none" stroke="#3b3b3b" strokeWidth="2" />
      <circle cx="50" cy="50" r="14" fill={R} />
      <path d="M50 36a14 14 0 0 1 14 14" stroke={Y} strokeWidth="5" fill="none" />
      <circle cx="50" cy="50" r="3" fill={K} />
    </>
  ),
  notes: () => (
    <g fill={K} {...ink}>
      <g className="sk-note sk-note--a">
        <path d="M26 70V30l22-6v40" fill="none" />
        <ellipse cx="20" cy="72" rx="9" ry="7" />
        <ellipse cx="42" cy="66" rx="9" ry="7" />
      </g>
      <g className="sk-note sk-note--b">
        <path d="M76 56V20q10 6 12 16" fill="none" />
        <ellipse cx="70" cy="58" rx="9" ry="7" fill={R} />
      </g>
    </g>
  ),
  mic: () => (
    <>
      <path d="M50 58v26M34 90h32" {...ink} fill="none" />
      <path d="M28 44q0 22 22 22t22-22" {...ink} fill="none" />
      <rect x="36" y="8" width="28" height="48" rx="14" fill="#9aa3ad" {...ink} />
      <path d="M38 22h24M38 32h24M38 42h24" stroke={K} strokeWidth="2.5" />
    </>
  ),
  scissors: () => (
    <>
      <g className="sk-blade sk-blade--a">
        <path d="M50 50 92 20" stroke="#9aa3ad" strokeWidth="9" strokeLinecap="round" />
        <circle cx="26" cy="68" r="13" fill="none" stroke={R} strokeWidth="8" />
        <path d="M36 60 50 50" stroke={R} strokeWidth="8" />
      </g>
      <g className="sk-blade sk-blade--b">
        <path d="M50 50 92 80" stroke="#9aa3ad" strokeWidth="9" strokeLinecap="round" />
        <circle cx="26" cy="32" r="13" fill="none" stroke={R} strokeWidth="8" />
        <path d="M36 40 50 50" stroke={R} strokeWidth="8" />
      </g>
      <circle cx="50" cy="50" r="4" fill={K} />
    </>
  ),
  filmstrip: () => (
    <>
      <rect x="2" y="24" width="96" height="52" fill={K} />
      <g className="sk-frames">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={6 + i * 30} y="34" width="24" height="32" fill={[Y, B, R, P, G, C][i]} />
        ))}
      </g>
      <path d="M2 28h96M2 72h96" stroke="#fff8ea" strokeWidth="3" strokeDasharray="5 5" />
    </>
  ),
  play: () => (
    <>
      <circle cx="50" cy="50" r="42" fill={R} {...ink} />
      <path d="M40 30v40l32-20Z" fill="#fff8ea" {...ink} />
    </>
  ),
  curtain: () => (
    <>
      <rect x="4" y="6" width="92" height="12" fill={Y} {...ink} />
      <path className="sk-cur sk-cur--l" d="M6 18h40c-4 24 2 50 0 76H6Z" fill={R} {...ink} />
      <path className="sk-cur sk-cur--r" d="M94 18H54c4 24-2 50 0 76h40Z" fill={R} {...ink} />
      <path d="M18 18v74M32 18v74M68 18v74M82 18v74" stroke="#9e1c13" strokeWidth="3" />
    </>
  ),
  spotlight: () => (
    <>
      <path className="sk-beam" d="M44 30 4 96h80L62 30Z" fill="#ffe680" opacity="0.75" />
      <rect x="36" y="6" width="32" height="28" rx="4" fill={K} {...ink} />
      <ellipse cx="52" cy="34" rx="16" ry="5" fill={Y} {...ink} />
    </>
  ),
  tv: ({ text }) => (
    <>
      <path d="M36 8l14 14 14-14" {...ink} fill="none" />
      <rect x="6" y="22" width="88" height="66" rx="8" fill="#8a5a3c" {...ink} />
      <rect className="sk-screen" x="14" y="30" width="58" height="50" rx="6" fill="#bcd" {...ink} />
      <circle cx="83" cy="40" r="4" fill={K} />
      <circle cx="83" cy="54" r="4" fill={K} />
      {text && <text x="43" y="64" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="30" fill={K}>{text}</text>}
    </>
  ),
  blindfold: () => (
    <>
      <circle cx="50" cy="52" r="38" fill="#d9a77a" {...ink} />
      <path d="M8 40q42-10 84 0v18q-42-10-84 0Z" fill={K} {...ink} />
      <path d="M90 46q8 6 2 20M88 50q10 0 6 14" stroke={K} strokeWidth="4" fill="none" />
      <path d="M36 74q14 8 28 0" {...ink} fill="none" />
      <text className="sk-q" x="74" y="22" fontFamily="Bangers, sans-serif" fontSize="26" fill={R}>?</text>
    </>
  ),
  remote: () => (
    <>
      <path className="sk-zap" d="M50 4v10M36 8l6 8M64 8l-6 8" stroke={Y} strokeWidth="5" strokeLinecap="round" />
      <rect x="32" y="20" width="36" height="74" rx="10" fill="#2b2b2b" {...ink} />
      <circle cx="50" cy="34" r="7" fill={R} />
      {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={40 + c * 12} y={50 + r * 12} width="8" height="7" rx="2" fill={C} />))}
    </>
  ),
  masks: () => (
    <>
      <path d="M6 20q22-8 42 0-2 34-22 40Q6 54 6 20Z" fill={Y} {...ink} />
      <path d="M16 30l6 2M32 32l6-2M18 44q8 6 16 0" {...ink} fill="none" />
      <path d="M52 34q22-8 42 0-2 34-22 40-20-6-20-40Z" fill={B} {...ink} />
      <path d="M62 44l6 2M78 46l6-2M64 62q8-6 16 0" stroke="#fff8ea" strokeWidth="4" fill="none" strokeLinecap="round" />
    </>
  ),
  map: () => (
    <>
      <path d="M6 18l28-8 32 10 28-8v70l-28 8-32-10-28 8Z" fill="#f3e6c4" {...ink} />
      <path d="M34 10v70M66 20v70" stroke={K} strokeWidth="2" />
      <path className="sk-path" d="M16 74q14-30 30-10t36-40" fill="none" stroke={R} strokeWidth="4" strokeDasharray="6 6" />
      <path d="M74 18l12 12M86 18 74 30" stroke={R} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  stopwatch: () => (
    <>
      <rect x="42" y="4" width="16" height="10" fill={K} />
      <circle cx="50" cy="56" r="38" fill="#fff8ea" {...ink} />
      <path className="sk-hand" d="M50 56V28" stroke={R} strokeWidth="5" strokeLinecap="round" />
      <circle cx="50" cy="56" r="5" fill={K} />
    </>
  ),
  // DaVinci Resolve, the software both post-production workshops used: an app tile with its name
  resolve: () => (
    <>
      <rect x="8" y="8" width="84" height="70" rx="18" fill="#22252b" {...ink} />
      <rect x="12" y="12" width="76" height="62" rx="14" fill="none" stroke="url(#rsv)" strokeWidth="3" />
      <defs>
        <linearGradient id="rsv" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3fb6ff" />
          <stop offset=".5" stopColor="#ffd21f" />
          <stop offset="1" stopColor="#ff4f8a" />
        </linearGradient>
      </defs>
      <g className="sk-petals">
        <ellipse cx="50" cy="32" rx="9" ry="12" fill="#3fb6ff" />
        <ellipse cx="38" cy="52" rx="12" ry="9" fill="#ffd21f" transform="rotate(-30 38 52)" />
        <ellipse cx="62" cy="52" rx="12" ry="9" fill="#ff4f8a" transform="rotate(30 62 52)" />
      </g>
      <rect x="10" y="82" width="80" height="14" rx="3" fill={K} />
      <text x="50" y="93" textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight="700" fontSize="9.5" fill="#fff8ea">DAVINCI RESOLVE</text>
    </>
  ),
  // the colour page: Lift / Gamma / Gain wheels with their pucks drifting around
  gradepanel: () => (
    <>
      <rect x="2" y="18" width="96" height="64" rx="6" fill="#1d1f24" {...ink} />
      {[18, 50, 82].map((cx, i) => (
        <g key={cx}>
          <circle cx={cx} cy="46" r="13" fill="url(#hue)" stroke="#000" strokeWidth="1.5" />
          <circle className={`sk-puck sk-puck--${i}`} cx={cx} cy="46" r="2.6" fill="#fff" stroke="#000" strokeWidth="1" />
          <rect x={cx - 12} y="64" width="24" height="3" rx="1.5" fill="#444" />
          <rect className={`sk-slider sk-slider--${i}`} x={cx - 2} y="62" width="4" height="7" rx="1" fill="#e8e8e8" />
          <text x={cx} y="78" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="6.5" fill="#bbb">{["LIFT", "GAMMA", "GAIN"][i]}</text>
        </g>
      ))}
      <defs>
        <radialGradient id="huec">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff4f4f" />
          <stop offset=".33" stopColor="#ffe14f" />
          <stop offset=".66" stopColor="#4fd1ff" />
          <stop offset="1" stopColor="#c64fff" />
        </linearGradient>
      </defs>
      <text x="50" y="30" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="7" fill="#888">PRIMARIES</text>
    </>
  ),
  // an edit timeline with clips and a running playhead
  timeline: () => (
    <>
      <rect x="2" y="20" width="96" height="60" rx="5" fill="#1d1f24" {...ink} />
      <rect x="8" y="30" width="34" height="11" rx="2" fill="#4f8cff" />
      <rect x="44" y="30" width="26" height="11" rx="2" fill="#4f8cff" />
      <rect x="72" y="30" width="20" height="11" rx="2" fill="#a77bff" />
      <rect x="8" y="45" width="50" height="11" rx="2" fill="#3aa357" />
      <rect x="60" y="45" width="32" height="11" rx="2" fill="#3aa357" />
      <path d="M8 66q6-6 12 0t12 0 12 0 12 0 12 0 12 0 12 0" fill="none" stroke="#ffd21f" strokeWidth="2.5" />
      <g className="sk-playhead">
        <path d="M14 24v52" stroke="#e5392b" strokeWidth="2.5" />
        <path d="M10 22h8l-4 5Z" fill="#e5392b" />
      </g>
    </>
  ),
  check: ({ text = "DONE" }) => (
    <>
      <circle cx="50" cy="50" r="42" fill={G} {...ink} />
      <circle cx="50" cy="50" r="34" fill="none" stroke="#fff8ea" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M30 46l12 12 26-24" stroke="#fff8ea" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="50" y="80" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="13" fill="#fff8ea">{text}</text>
    </>
  ),
};
