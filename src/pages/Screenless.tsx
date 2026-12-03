import "./ProjectDetail.css";

// Screenless case study page documenting the 2024 Exposys Data Labs internship project
function Screenless() {
  return (
    <main className="project-page">
      {/* Main project title */}
      <h1 className="project-title">Screenless — Reduce Screen Time</h1>

      {/* Project metadata summary (role/discipline, organisation, and year) */}
      <section className="project-section">
        <p className="project-text">
          UI/UX Design · Web Development · Internship Project
        </p>
        <p className="project-text">Organisation: Exposys Data Labs</p>
        <p className="project-text">Internship: 2024</p>
      </section>

      {/* Section 01: High-level summary and goals of the screen-time reminder app */}
      <section className="project-section">
        <h2 className="project-underline-heading">01. Project Overview</h2>
        <p className="project-text">
          Screenless is a web-based application developed to help users manage
          their screen time by setting reminders and taking regular breaks.
        </p>
        <p className="project-text">
          The project explored the concept of screenless technology, using voice
          alerts to create a more accessible and less screen-dependent user
          experience.
        </p>
        <p className="project-text">
          The aim was to encourage users to take breaks, improve productivity and
          reduce unnecessary screen usage.
        </p>
      </section>

      {/* Section 02: Core concept behind voice-driven interval reminders */}
      <section className="project-section">
        <h2 className="project-underline-heading">02. The Concept</h2>
        <p className="project-text">
          Traditional applications often require users to interact continuously
          with a screen. This project explored an alternative approach through
          voice-based interactions.
        </p>
        <p className="project-text">
          The application allows users to set a timer and receive spoken
          reminders at specific intervals, helping them manage their time without
          constantly checking their devices.
        </p>
      </section>

      {/* Section 03: Four-stage workflow covering Research, Design, Development, and Testing */}
      <section className="project-section">
        {/* `&amp;` renders an ampersand safely inside JSX */}
        <h2 className="project-underline-heading">03. Research &amp; Development</h2>
        <p className="project-text">
          The project was divided into four main stages:
        </p>

        <h3 className="project-sublabel">Research</h3>
        <p className="project-text">
          Explored existing screenless applications and technologies, including
          voice, gesture and contextual interactions.
        </p>
        <p className="project-text">
          Research also considered user needs and preferences.
        </p>

        <h3 className="project-sublabel">Design</h3>
        <p className="project-text">
          Developed the application concept and worked on wireframes, prototypes
          and high-fidelity designs, focusing on simplicity and ease of use.
        </p>

        <h3 className="project-sublabel">Development</h3>
        <p className="project-text">
          Built the web application using HTML, CSS and JavaScript. The
          implementation included the timer functionality and voice alerts.
        </p>

        <h3 className="project-sublabel">Testing</h3>
        <p className="project-text">
          Tested the application to check its functionality and usability, making
          adjustments where necessary.
        </p>
      </section>

      {/* Section 04: Key features and screenshots of web and mobile app interfaces */}
      <section className="project-section">
        <h2 className="project-underline-heading">04. The Application</h2>
        <p className="project-text">
          The final product was a web-based timer application designed to help
          users reduce screen time.
        </p>
        <p className="project-text">Key features included:</p>
        <ul className="project-list">
          <li>Customisable timer duration.</li>
          <li>Start and reset controls.</li>
          <li>Countdown display.</li>
          <li>Voice alerts reminding users to take breaks.</li>
        </ul>

        <p className="project-text">
          The application was also made available through a mobile app format.
        </p>

        {/* Lazy-loaded screenshots of the web timer and mobile app views using relative paths */}
        <div className="project-screenless-shots">
          <img
            src="./images/web.png"
            alt="Screenless web timer interface"
            loading="lazy"
          />
          <img
            src="./images/app 1.png"
            alt="Screenless mobile app timer screen"
            loading="lazy"
          />
          <img
            src="./images/app 2.png"
            alt="Screenless mobile app home screen"
            loading="lazy"
          />
        </div>
      </section>

      {/* Section 05: Usability findings and overall internship outcome */}
      <section className="project-section">
        <h2 className="project-underline-heading">05. Project Outcome</h2>
        <p className="project-text">
          The completed application demonstrated how voice alerts could support a
          screenless interaction experience.
        </p>
        <p className="project-text">
          According to the project report, user testing indicated that the
          application was easy to use and helped remind users to take breaks.
        </p>
        <p className="project-text">
          The project provided practical experience in application design, web
          development and user-centred design.
        </p>
      </section>

      {/* Section 06: Tech stack and supporting tools used during the internship */}
      <section className="project-section">
        <h2 className="project-underline-heading">06. Technologies &amp; Tools</h2>
        <p className="project-text">
          Development: HTML · CSS · JavaScript
        </p>
        <p className="project-text">
          Tools: Notepad · Tiiny.host · WebIntoApp · Google Drive
        </p>
      </section>

      {/* Section 07: Walkthrough video demonstrating timer and voice alerts */}
      <section className="project-section">
        <h2 className="project-underline-heading">07. Demonstration</h2>
        <p className="project-text">See Screenless in action.</p>

        {/* `preload="metadata"` fetches video dimensions/duration first without pre-downloading the full file */}
        <div className="project-video-box">
          <video controls playsInline preload="metadata">
            <source src="./videos/demo video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <p className="project-text">
          A short demonstration explaining the application, its features and how
          the timer and voice alerts work.
        </p>
      </section>

      {/* Section 08: Repository link and personal learning reflection */}
      <section className="project-section">
        <h2 className="project-underline-heading">08. Source Code</h2>
        <p className="project-text">Interested in the technical implementation?</p>
        <p className="project-text">
          {/* Opens GitHub repository in a new tab with noopener noreferrer for security */}
          <a
            className="project-inline-link"
            href="https://github.com/Sayo2003/Screenless-Application/tree/main"
            target="_blank"
            rel="noopener noreferrer"
          >
            View the source code on GitHub
          </a>
        </p>
        <p className="project-text">What I learned</p>
        <p className="project-text">
          This project gave me an opportunity to explore screenless technology and
          understand how alternative interaction methods can improve user
          engagement. It also helped me develop practical experience in
          designing, developing and testing a web-based application.
        </p>
      </section>
    </main>
  );
}

// Export Screenless component for routing in the portfolio app
export default Screenless;