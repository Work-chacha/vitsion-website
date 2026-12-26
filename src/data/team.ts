// The "one by one" rows on the Team page, top of the club first.
// Film credits come from the film posters and src/data/films.json. To tell more about someone,
// edit `about` or add to `films`.

export type FilmCredit = { title: string; did: string; poster: string; link?: string };
export type CrewMember = {
  /** file name in public/teams/vox/photo (row photo) and /cut (group poster); also the row's anchor id */
  cut: string;
  name: string;
  role: string;
  film: string;
  about: string;
  films: FilmCredit[];
  color: "yellow" | "red" | "blue";
};

const CROSS_TALK = { title: "Cross Talk", poster: "/Films-vox/cross-talk.webp", link: "https://youtu.be/3l5vtIZThxA" };
const CAMEO = { title: "Cameo", poster: "/Films-vox/cameo.webp", link: "https://youtu.be/HMlmdInIsF8" };
const DUPE = { title: "Dupe", poster: "/Films-vox/dupe.webp", link: "https://youtu.be/sPEp1kH1H30" };
const TAKE_CARE = { title: "Take Care", poster: "/Films-vox/upcoming.webp" };

export const CREW: CrewMember[] = [
  {
    cut: "vineeth", name: "Vineeth Radhakrishnan", role: "Faculty Coordinator", film: "Manichitratazhu", color: "yellow",
    about: "The faculty member behind VITSION Movie Makers at VIT Chennai.",
    films: [],
  },
  {
    cut: "guru", name: "Gurusreeram", role: "Chairperson", film: "Vinnaithaandi Varuvaayaa", color: "red",
    about: "Heads the club as Chairperson, and is named in the credits of the short film Cameo.",
    films: [{ ...CAMEO, did: "Film credit" }],
  },
  {
    cut: "mohana", name: "Mohana Ramanan", role: "Vice Chairperson", film: "Ante Sundaraniki", color: "blue",
    about: "Writer and director with three VITSION shorts: two thrillers and a silent film.",
    films: [
      { ...CROSS_TALK, did: "Writer, director, cinematographer" },
      { ...CAMEO, did: "Writer, director" },
      { ...DUPE, did: "Director, actor" },
    ],
  },
  {
    cut: "rashmi", name: "Rashmi", role: "Vice Chairperson", film: "Hi Nanna", color: "red",
    about: "One of VITSION's two Vice Chairpersons, alongside Mohana Ramanan.",
    films: [],
  },
  {
    cut: "srivathsan", name: "Srivathsan", role: "Secretary", film: "Meiyazhagan", color: "yellow",
    about: "Works on both sides of the camera: acted in and co-wrote Cross Talk, and directs the upcoming Take Care.",
    films: [
      { ...TAKE_CARE, did: "Director · coming soon" },
      { ...CROSS_TALK, did: "Actor, co-writer" },
    ],
  },
  {
    cut: "thanmayya", name: "Thanmayya Vinod", role: "Joint Secretary", film: "Black Swan", color: "blue",
    about: "Joint Secretary, and the female lead of the thriller Cross Talk.",
    films: [{ ...CROSS_TALK, did: "Female lead" }],
  },
];
