function About() {
  const interests = [
    {
      title: "Visual design",
      description: "Exploring layouts, typography and visual communication.",
      image: "./images/visual-design.png",
      alt: "Visual design moodboard and layout exploration",
    },
    {
      title: "Animation",
      description: "Bringing ideas and objects to life through movement.",
      image: "./images/animation.png",
      alt: "3D character animation scene on screen",
    },
    {
      title: "Creative technology",
      description: "Combining technology with creative ideas.",
      image: "./images/creative-technology.png",
      alt: "Interactive projection and creative technology installation",
    },
    {
      title: "Storytelling",
      description: "Communicating ideas through imagery and experiences.",
      image: "./images/storytelling.png",
      alt: "Grid of cinematic frames representing visual storytelling",
    },
  ];

  const clubsAndActivities = [
    {
      name: "ONEIROS'22",
      role: "Organizing Committee",
      description: "Contributed to event planning and coordination efforts.",
      period: "2022",
    },
    {
      name: "Scribbles – The Art Community",
      role: "Head of Design",
      description:
        "Led a team of five, overseeing and coordinating creative projects and events.",
      period: "2021 – 2022",
    },
    {
      name: "Boxing Club",
      role: "2 Year Trainee",
      description:
        "Actively participated in the college boxing club for two years through regular training sessions and competitons.",
      period: "2021 – 2023",
    },
    {
      name: "Surf Club",
      role: "",
      description:
        "Attended regular pool sessions and skating sessions on Monday's. I was able to take part in one of the surf trip to bundoran and learned which help me polish my surfing skills",
      period: "2026 Sep – 2027 August",
    },
  ];

  return (
    <main className="about-page">
      <section className="about-hero">
        <h1>A little about me</h1>
        <p className="about-eyebrow">INTRODUCTION</p>
        <div className="about-intro-copy">
          <p>
            “I'm Sayonil Daspoddar, a designer with an interest in animation,
            technology and visual storytelling. I enjoy exploring different
            creative disciplines and finding ways to bring ideas to life through
            design and interactive experiences.
          </p>
          <p>
            My interests span across digital design, creative media and
            technology, and I'm always looking for opportunities to learn,
            experiment and develop new skills.”
          </p>
        </div>
      </section>

      <hr className="about-divider" />

      <section className="about-section">
        <h2 className="about-section-number">01 What Intrest's me</h2>
        <h3 className="about-section-subhead">THINGS I ENJOY EXPLORING</h3>

        <div className="interests-grid">
          {interests.map((item) => (
            <article className="interest-item" key={item.title}>
              <div className="interest-image-frame">
                <img src={item.image} alt={item.alt} />
              </div>
              <h4 className="interest-title">{item.title}</h4>
              <p className="interest-description">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2 className="about-section-number">02 Clubs and Activities</h2>

        <div className="clubs-list">
          {clubsAndActivities.map((club) => (
            <div className="club-entry" key={club.name}>
              <h3 className="club-name">-{club.name}</h3>
              {club.role && <p className="club-role">{club.role}</p>}
              <p className="club-description">{club.description}</p>
              <p className="club-period">{club.period}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section about-closing">
        <h2 className="about-section-number">
          03 Always curious and Always creating
        </h2>
        <p className="closing-statement">
          I'm driven by the desire to explore ideas, experiment with different
          forms of creativity and turn imagination into something meaningful.
        </p>
      </section>
    </main>
  );
}

export default About;