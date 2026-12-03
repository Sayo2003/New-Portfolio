// Home page component serving as the main landing view of the portfolio
function Home() {
  return (
    <main>
      {/* Hero Section: Two-column intro with headline, bio, CTA button, and portrait */}
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">DESIGNER</span>
          <h1>Designing ideas into experience</h1>
          <p>
            Hello I am Sayonil Daspoddar, a designer
            interested in the intersection of design,
            animation and technology.
          </p>
          {/* Hash-based anchor link (`#/work`) compatible with React Router's HashRouter */}
          <a className="button" href="#/work">VIEW MY WORK</a>
        </div>

        {/* Relative image path ("./images/...") ensures portrait loads on GitHub Pages */}
        <div className="hero-image">
          <img src="./images/portfolio.png" alt="Portrait of Sayonil" />
        </div>
      </section>

      {/* Selected Work Section: Preview grid of featured portfolio projects */}
      <section className="selected-work">
        <div className="section-heading">
          <h2>SELECTED WORK</h2>
          {/* `&gt;` renders a literal `>` character safely inside JSX */}
          <a href="#/work">view all projects &gt;</a>
        </div>

        {/* Three-card project grid linking to the Work overview page */}
        <div className="project-grid">
          <a className="project-card" href="#/work">
            <img src="./images/easypix.png" alt="EasyPix project" />
            <p>BLOG: Click Into the Moment – My Experience Creating an Advertisement</p>
          </a>

          <a className="project-card" href="#/work">
            <img src="./images/screenless.png" alt="Screenless project" />
            <p>Screenless – Reduce Screen Time</p>
          </a>

          <a className="project-card" href="#/work">
            <img src="./images/table-tennis.png" alt="Table tennis animation" />
            <p>Table Tennis — A Study of Motion</p>
          </a>
        </div>
      </section>

      {/* About Preview Section: Short personal summary with a link to the full About page */}
      <section className="about-preview">
        <span className="eyebrow">ABOUT ME</span>
        <p>
          I'm Sayonil Daspoddar, a designer with an interest in
          animation, technology and visual storytelling. I enjoy
          exploring different creative disciplines and bringing
          ideas to life through design and interactive experiences.
        </p>
        <a className="button" href="#/about">MORE ABOUT ME</a>
      </section>

      {/* Contact Banner Section: Call-to-action opening the user's default email client */}
      <section id="contact" className="contact-banner">
        <h3>Have a Project!</h3>
        <h2>Let's Talk</h2>
        {/* `mailto:` protocol triggers an email draft addressed to sayonil.dp@gmail.com */}
        <a className="button" href="mailto:sayonil.dp@gmail.com">CONNECT</a>
      </section>
    </main>
  );
}

// Export Home component as the default route (`/`) in App.tsx
export default Home;