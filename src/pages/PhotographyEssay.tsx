import "./ProjectDetail.css";

// Shape of each photography entry with thumbnail/edited image sources and copy
interface PhotoStudy {
  id: string;
  heading: string;
  thumbnailSrc: string;
  editedSrc: string;
  alt: string;
  caption: string;
  paragraphs: string[];
}

// Photography Series blog page where clicking a thumbnail opens the edited image in a new tab
function PhotographyEssay() {
  // Vite base path ("./" or repo subpath) so public/ assets resolve on GitHub Pages
  const base = import.meta.env.BASE_URL;

  // Defined inside PhotographyEssay() so `base` is in scope; update .jpg names to match `public/images/`
  const photoStudies: PhotoStudy[] = [
    {
      id: "formal-headshot",
      heading: "1. Formal Headshot",
      // Thumbnail image displayed inline on the blog page
      thumbnailSrc: `${base}images/headshot-thumb.jpg`,
      // Full edited image opened in a new tab when the thumbnail is clicked
      editedSrc: `${base}images/headshot-edited.jpg`,
      alt: "Formal Headshot photograph",
      caption: "Click the thumbnail to open the full edited version in a new tab.",
      paragraphs: [
        "The purpose of this shot was to create a professional yet approachable portrait that presents me appropriately for a professional environment. I chose this outfit because the colours of the light coat and sweater complemented each other. The coat gave the outfit a formal appearance, while the plain sweater kept it simple and professional.",
        "The background is one of the walls in my kitchen and hall area. Since the walls are painted white, I used that to my advantage so the focus of the photo would be on me and who I am. The shot was inspired by official photos such as those for passports and documents, so I framed it in a similar manner. The lighting was also good, with around five dim light bulbs creating even light throughout the room.",
        "The camera had a fixed aperture of f/1.8 allowing light to enter, while an ISO of 400 and a shutter speed of 1/10 second helped capture my face against the bright background. During editing, I cropped the lower portion of the image because the headshot framing felt imbalanced—using official document photos as a reference, I wanted myself centred without drawing too much attention to the background. The image communicates professionalism through formal attire, while smiling makes it approachable rather than overly serious or intimidating.",
      ],
    },
    {
      id: "aesthetic-shot",
      heading: "2. Aesthetic Shot",
      // Thumbnail image displayed inline on the blog page
      thumbnailSrc: `${base}images/aesthetic-thumb.jpg`,
      // Full edited image opened in a new tab when the thumbnail is clicked
      editedSrc: `${base}images/aesthetic-edited.jpg`,
      alt: "Aesthetic Shot night-time photograph",
      caption: "Click the thumbnail to open the full edited version in a new tab.",
      paragraphs: [
        "I chose to capture a night-time scene I noticed while returning from the gym and walking upstairs. A single star in the sky caught my attention, positioned above the trees, cars, streetlights, and a floating cloud all sharing the same frame beneath it.",
        "Although the star appears near the centre of the scene, its isolation in the sky creates a feeling of solitude, reinforced by the one-way road leading forward into the distance. The beauty of the moment helped ease my tension, and seeing the star surrounded by everything beneath it made me feel part of a moment at the centre of the universe.",
        "The camera had a fixed aperture of f/1.8 to let plenty of light into the lens in dark night-time surroundings. I used an ISO of 1250 to increase light sensitivity and a shutter speed of 1/8 second to let more light reach the sensor, keeping the camera steady to reduce blur. During editing, I increased brightness to +30 and reduced exposure to -50 so the star stands out more clearly against the darker night sky while dimming the streetlights and preserving the atmosphere.",
      ],
    },
    {
      id: "passion-shot",
      heading: "3. Passion Shot",
      // Thumbnail image displayed inline on the blog page
      thumbnailSrc: `${base}images/passion-thumb.jpg`,
      // Edited image opened in a new tab when the thumbnail is clicked
      editedSrc: `${base}images/passion-edited.jpg`,
      alt: "Passion Shot pencil sketch photograph",
      caption: "Click the thumbnail to open the full edited version in a new tab.",
      paragraphs: [
        "For the passion shot, I focused on my sketch because it represents my lifelong interest in doodling and drawing characters from media I enjoy, such as movies, TV, anime, and comic books. The photo shows the sketch in my art book alongside the pencils and eraser used to create it, capturing both the artwork and the tools behind it.",
        "I deliberately used the main room light instead of my desk lamp for dim lighting because the pencil sketch has a shaded, greyish tone, and the character I drew has been through many hardships that bright lighting would not suit.",
        "The camera had a fixed aperture of f/1.8 to let in light and create a shallow depth of field that separates the drawing from its surroundings, paired with ISO 100 for low noise and a 1/45 second shutter speed for the still subject. During editing, I cropped out extra surroundings to draw attention to the sketch and tools, and used my phone's Tidy Up tool to remove distracting shadows while keeping the intentional dim lighting and shaded mood intact.",
      ],
    },
  ];

  return (
    <main className="project-page">
      {/* Main blog headline without the word "Essay" */}
      <h1 className="project-title">
        Blog: Photography Series — Emotion, Light &amp; Story
      </h1>

      {/* Opening reflection */}
      <section className="project-section">
        <p className="project-text">
          Photography is more than capturing images. It is the art of preserving
          emotion, freezing fleeting seconds, and turning ordinary moments into
          timeless stories. Every photograph holds a heartbeat, a whisper of
          light, and a fragment of truth that might otherwise be forgotten.
        </p>
      </section>

      {/* Photo study blocks with clickable thumbnails opening the edited version */}
      {photoStudies.map((study) => (
        <section className="project-section" key={study.id}>
          <h2 className="project-heading">{study.heading}</h2>

          {/* Clicking the thumbnail opens the full-size edited image in a new tab */}
          <figure className="project-figure project-figure--wide">
            <a
              href={encodeURI(study.editedSrc)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open full edited version of ${study.alt} in a new tab`}
            >
              <img
                src={encodeURI(study.thumbnailSrc)}
                alt={`${study.alt} (Thumbnail)`}
                loading="lazy"
              />
            </a>
            <figcaption className="project-caption">{study.caption}</figcaption>
          </figure>

          {study.paragraphs.map((text, index) => (
            <p className="project-text" key={index}>
              {text}
            </p>
          ))}
        </section>
      ))}
    </main>
  );
}

// Export PhotographyEssay component for use in App.tsx routes
export default PhotographyEssay;