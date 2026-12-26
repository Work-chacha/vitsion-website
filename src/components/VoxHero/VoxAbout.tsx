import { useMemo, useRef } from "react";
import VoxTitle from "./VoxTitle";
import useReveal from "./useReveal";
import { paperClip } from "./letterStyles";
import "./VoxHero.css";
import "./VoxSections.css";

// "About" in the collage style: each block is a logo pasted on coloured paper next to a torn note,
// with marker highlights that swipe on as you reach them.

export default function VoxAbout() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  const clips = useMemo(() => Array.from({ length: 6 }, () => paperClip(true)), []);

  return (
    <section ref={ref} className="vsec vsec--about">
      {/* live ransom-note letters, like the hero: they keep changing, hover one to hold it */}
      <VoxTitle text="ABOUT" as="h2" className="vsec__vox" />

      {/* stray photo cut-outs at the edges */}
      <figure className="vdeco vdeco--a" data-reveal="left" aria-hidden="true">
        <div className="vdeco__paper" style={{ clipPath: clips[4], background: "#ffd21f" }}>
          <img src="/Gallery/workshop1.webp" alt="" loading="lazy" decoding="async" />
        </div>
        <i className="vtape" />
      </figure>
      <figure className="vdeco vdeco--b" data-reveal="right" aria-hidden="true">
        <div className="vdeco__paper" style={{ clipPath: clips[5], background: "#2457d6" }}>
          <img src="/Gallery/CIneShark1.webp" alt="" loading="lazy" decoding="async" />
        </div>
      </figure>

      {/* VITSION */}
      <div className="vab-row">
        <div className="vab-art vab-art--yellow" data-reveal="left">
          <div className="vab-art__paper" style={{ clipPath: clips[0] }}>
            <img src="/Home/vox/vitsion-logo-ink.webp" alt="VITSION logo" loading="lazy" decoding="async" />
          </div>
          <i className="vtape vtape--tl" />
          <svg className="vscribble" viewBox="0 0 200 200" aria-hidden="true">
            <path d="M100 12 C 160 10, 192 60, 186 110 C 180 165, 120 194, 72 184 C 24 174, 6 120, 16 78 C 26 36, 70 14, 112 18" />
          </svg>
        </div>
        <div className="vab-copy" data-reveal="right">
          <div className="vab-vox">
            <VoxTitle as="h3" />
          </div>
          <div className="vnote" style={{ clipPath: clips[1] }}>
            <p>
              VITSION Movie Makers Club is the <mark>official filmmaking and visual storytelling community</mark> of VIT Chennai.
              The club brings together passionate students interested in cinema, short films, screenwriting, direction,
              cinematography, editing, and production. VITSION serves as a creative platform where{" "}
              <mark className="is-red">ideas turn into stories and stories into films</mark> through hands-on projects, workshops,
              collaborations, and screenings. The club aims to nurture talent, encourage original storytelling, and build a strong
              filmmaking culture on campus.
            </p>
          </div>
        </div>
      </div>

      {/* VIT CHENNAI */}
      <div className="vab-row vab-row--flip">
        <div className="vab-art vab-art--news" data-reveal="right">
          <div className="vab-art__paper" style={{ clipPath: clips[2] }}>
            <img src="/Home/vox/vit-logo-ink.webp" alt="VIT Chennai logo" loading="lazy" decoding="async" />
          </div>
          <i className="vtape vtape--tr" />
        </div>
        <div className="vab-copy" data-reveal="left">
          <div className="vab-vox vab-vox--straight">
            <VoxTitle text="VIT CHENNAI" as="h3" />
          </div>
          <div className="vnote vnote--white" style={{ clipPath: clips[3] }}>
            <p>
              For <mark>over 15 years</mark>, VIT Chennai has built a strong record of academic excellence, offering students the
              freedom to tailor their education through the <mark className="is-blue">Fully Flexible Credit System (FFCS)</mark>. This
              system allows learners to choose their courses, faculty, and schedules according to their interests and goals. The
              campus encourages a globally competitive learning environment through project-based education, along with ample
              opportunities for research and innovation. Supported by state-of-the-art infrastructure and a vibrant student
              community, VIT Chennai continues to promote holistic development and high academic standards.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
