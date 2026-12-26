// Globus '26 — VITSION's film fest. Its three tracks and their events (moved here from the three
// track pages). Posters live in public/Globus/globus_posters; small copies in public/Globus/vox
// (n-md.webp, 640px, for lists; n-lg.webp, 1250px, for reading rule sheets).

export type GlobusEvent = {
  title: string;
  desc: string;
  date: string;
  time: string;
  venue: string;
  poster: number; // globus_posters/<n>.png
  sheets: number[]; // "about" and "rules" sheets
};
export type GlobusTrack = { key: "create" | "compete" | "conquer"; path: string; name: string; tagline: string; color: string; events: GlobusEvent[] };

export const globusPoster = (n: number, size: "md" | "lg" = "md") => `/Globus/vox/${n}-${size}.webp`;

export const GLOBUS_TRACKS: GlobusTrack[] = [
  {
    key: "create",
    path: "/online-events",
    name: "Create",
    tagline: "Online contests — enter from anywhere",
    color: "#2457d6",
    events: [
      { title: "FRAME BY FRAME", desc: "Add your magic (edit) to a given movie. Let every cut, beat, and transition speak your vision.", date: "23 MAR", time: "12:00 PM", venue: "Online", poster: 1, sheets: [2, 3] },
      { title: "SHUTTER SHOWDOWN", desc: "Capture a moment that speaks without words. Frame your vision and let your lens tell the story.", date: "23 MAR", time: "12:00 PM", venue: "Online", poster: 4, sheets: [5, 6] },
      { title: "REFRAME", desc: "Reimagine a classic with bold creativity. Design a poster that demands a second look.", date: "23 MAR", time: "12:00 PM", venue: "Online", poster: 7, sheets: [8, 9] },
      { title: "THE WRITER'S ROOM", desc: "Turn imagination into a gripping screenplay. Create characters and stories that feel real and unforgettable.", date: "23 MAR", time: "12:00 PM", venue: "Online", poster: 10, sheets: [11, 12] },
      { title: "DIALOGUE SHOWCASE", desc: "Write conversations that spark emotion and tension. Make every line powerful, natural, and memorable.", date: "23 MAR", time: "12:00 PM", venue: "Online", poster: 13, sheets: [14, 15] },
      { title: "FINAL CUT", desc: "Tell a powerful story in just a few minutes. Make every frame count.", date: "26 MAR", time: "10:00 AM", venue: "Netaji Audi", poster: 16, sheets: [17, 18, 19, 20] },
    ],
  },
  {
    key: "compete",
    path: "/main-events",
    name: "Compete",
    tagline: "Flagship events — where pressure meets passion",
    color: "#e5392b",
    events: [
      { title: "RETAKE", desc: "Relive iconic moments with precision and passion. Bring the screen to life with your performance.", date: "25 MAR", time: "11:40 AM", venue: "Netaji Audi", poster: 30, sheets: [31, 32] },
      { title: "CODEFLIX", desc: "Innovate for 24 hours without limits. Build the future of filmmaking from scratch.", date: "23 & 24 MAR", time: "4:00 PM (24 hrs)", venue: "Kasthurba Hall", poster: 21, sheets: [22, 23] },
      { title: "WHAT IF ?", desc: "Flip the script and rewrite the rules. Dare to imagine the unexpected and own the stage.", date: "25 MAR", time: "11:40 AM", venue: "AB-1 701", poster: 24, sheets: [25, 26] },
      { title: "MOVIE MINDS", desc: "Test your cinematic knowledge under pressure. Only the fastest and sharpest minds will win.", date: "25 MAR", time: "11:40 AM", venue: "AB-1 702", poster: 27, sheets: [28, 29] },
    ],
  },
  {
    key: "conquer",
    path: "/workshop",
    name: "Conquer",
    tagline: "Workshops — hands-on with industry experts",
    color: "#c99a00",
    events: [
      { title: "SCRIPT WRITING WORKSHOP", desc: "Learn the subtle art of Script Writing in this workshop with industry experts from Kollywood Cine Industry.", date: "25 MAR", time: "2:00 PM", venue: "Netaji Audi", poster: 33, sheets: [34, 35] },
      { title: "ART OF DIRECTION WORKSHOP", desc: "Learn the subtle art of Film Direction in this workshop with industry experts from Kollywood Cine Industry.", date: "27 MAR", time: "9:00 AM", venue: "Netaji Audi", poster: 36, sheets: [37, 38] },
    ],
  },
];
