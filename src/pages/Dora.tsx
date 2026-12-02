import { useState } from "react";
import "./ProjectDetail.css";

interface SmartImgProps {
  variants: string[];
  alt: string;
  lazy?: boolean;
}

function SmartImg({ variants, alt, lazy = true }: SmartImgProps) {
  const base = import.meta.env.BASE_URL;
  const exts = [".png", ".jpg", ".jpeg", ".webp", ".PNG", ".JPG", ".JPEG"];
  const [idx, setIdx] = useState(0);

  const candidates: string[] = [];
  for (const name of variants) {
    for (const ext of exts) {
      candidates.push(encodeURI(`${base}images/${name}${ext}`));
    }
  }

  return (
    <img
      src={candidates[idx]}
      alt={alt}
      loading={lazy ? "lazy" : "eager"}
      onError={() => {
        if (idx + 1 < candidates.length) {
          setIdx(idx + 1);
        }
      }}
    />
  );
}

function Dora() {
  const base = import.meta.env.BASE_URL;

  const figures = [
    {
      variants: ["White foam", "white foam"],
      alt: "Cover and base tray of the foam-board prototype",
      caption:
        "Figure 1: The cover (left) and base tray (right) of the foam-board prototype.",
    },
    {
      variants: ["Cover base", "cover base", "open base", "Open base"],
      alt: "Base tray loaded with four paper plates held upright",
      caption:
        "Figure 2: Base tray loaded with four paper plates held upright by the curved dividers.",
    },
    {
      variants: ["Pencil sketch", "pencil sketch"],
      alt: "Exploded pencil sketch of the dish dryer",
      caption:
        "Figure 3: Exploded sketch of the dryer: cover with handle and vent, second shelf, dish tray, steam in the base, and the on/off button.",
    },
    {
      variants: ["cover views", "Cover views", "figure 4", "Figure 4"],
      alt: "Sketches of the four parts: base, dish rack, cutlery shelf and cover",
      caption:
        "Figure 4: Sketches of the four parts: base with water tank and steam vents, dish rack, cutlery shelf and cover.",
    },
    {
      variants: ["Two students", "two students"],
      alt: "Group members sketching and testing templates at the table",
      caption:
        "Figure 5: Group members sketching and testing templates at the table.",
    },
    {
      variants: ["Hand-drawn display", "hand-drawn display"],
      alt: "Close-up of the display strip and up, confirm, and down buttons",
      caption:
        "Figure 6: Close-up of the display strip and the up, confirm and down buttons, with solid triangle arrows.",
    },
    {
      variants: ["Hand-drawn lettering", "hand-drawn lettering"],
      alt: "Close-up of control buttons alongside SANITIZE lettering",
      caption:
        'Figure 7: Close-up of the same buttons with chevron indicators, beside part of the lettering "SANITIZE".',
    },
  ];

  return (
    <main className="project-page">
      <h1 className="project-title">
        DORA (Dish organization and rapid air-drying): a dish dryer that dries a
        few dishes in about 5–10 minutes.
      </h1>

      <div className="project-dora-hero">
        <SmartImg
          variants={["dora", "Dora", "DORA"]}
          alt="DORA foam-board interactive dish dryer prototype"
          lazy={false}
        />
      </div>

      <section className="project-section">
        <h2 className="project-section-heading">01.Introduction</h2>
        <p className="project-text">
          This was a group project based on creating a prototype on a issue of
          making a sustainable dish rack and having interactive features. It was
          me and 2 other people that made up the team, brainstorming and
          mindmapping our ideas and feedback of what other people might need.
        </p>
      </section>

      <section className="project-section">
        <h2 className="project-section-heading">
          02.Design Explorations and Prototyping
        </h2>
        <p className="project-text">
          Our goal is to design an interactive dish dryer that dries and
          sanitizes a small load of dishes in about 5–10 minutes, so that people
          no longer have to wait for dishes to air-dry on a rack. The intention
          is that one person can dry their dishes straight after washing them
          and put them away, leaving space free for the next person. This
          matters most in shared kitchens. Take a house with five roommates.
          Roommate 1 cooks dinner, washes up, and leaves their dishes on the
          drying rack. Roommate 2 does the same when they cook, and so on. The
          rack fills up very quickly, and the roommates who cook last have
          nowhere to put their dishes. With a dryer, each person's dishes are
          ready within minutes and back in the cupboard before the next person
          needs the space. The interaction is designed to be simple and
          reassuring. The user loads the dishes, chooses a cycle (dry, sanitize
          or both), is prompted through each step, sees a progress bar while
          the dryer runs, and is told clearly when the dishes are finished.
        </p>

        <div className="project-dora-grid">
          {figures.map((fig) => (
            <figure key={fig.caption} className="project-dora-figure">
              <SmartImg variants={fig.variants} alt={fig.alt} />
              <figcaption>{fig.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="project-section">
        <h2 className="project-section-heading">
          03.Walkthrough of the Interaction
        </h2>
        <p className="project-text">
          Frames from our video of the prototype show the sequence a user
          follows: loading plates into the drawer, choosing a cycle with the up,
          down and confirm buttons, placing the lid, confirming, watching the
          blue progress bar fill and seeing the finish message [
          <a
            className="project-inline-link"
            href="#dora-video"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("dora-video")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            link to the video
          </a>
          ]
        </p>

        <div id="dora-video" className="project-video-box--native">
          <video controls playsInline preload="auto">
            <source
              src={encodeURI(`${base}videos/dora.mp4`)}
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>
    </main>
  );
}

export default Dora;