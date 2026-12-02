import { Link } from "react-router-dom";
import "./Work.css";

function Work() {
  return (
    <main className="work-page">
      <section className="work-projects">
        <h1 className="work-heading-upper">PROJECTS</h1>
        <p className="work-intro">
          A collection of projects where I explore design, technology and visual
          storytelling.
        </p>

        <div className="work-grid">
          <Link className="work-card" to="/work/easypix">
            <div className="work-box work-box--easypix">
              <img
                src="./images/easypix.png"
                alt="EasyPix advertisement project"
              />
            </div>
            <p className="work-caption">
              BLOG:Click Into the Moment – My Experience Creating an Advertisement
            </p>
          </Link>

          <Link className="work-card" to="/work/screenless">
            <div className="work-box work-box--screenless">
              <img
                src="./images/screenless.png"
                alt="Screenless app project"
              />
            </div>
            <p className="work-caption">Screenless — Reduce Screen Time</p>
          </Link>

          <Link className="work-card" to="/work/table-tennis">
            <div className="work-box work-box--table-tennis">
              <img
                src="./images/table-tennis.png"
                alt="Table tennis animation"
              />
            </div>
            <p className="work-caption">Table Tennis — A Study of Motion</p>
          </Link>

          <Link className="work-card" to="/work/dora">
            <div className="work-box work-box--dora">
              <img
                src="./images/dora.png"
                alt="DORA dish dryer prototype"
              />
            </div>
            <p className="work-caption">
              DORA (Dish organization and rapid air-drying): a dish dryer that
              dries a few dishes in about 5–10 minutes.
            </p>
          </Link>
        </div>
      </section>

      <section className="work-experience">
        <p className="work-eyebrow">PROFESSIONAL EXPERIENCE</p>
        <h2 className="work-experience-title">My Experience</h2>

        <div className="work-exp-group">
          <p className="work-exp-line">UI/UX Designer</p>
          <p className="work-exp-line">ExpoysysDataLabs</p>
          <p className="work-exp-line">August 2024 – October 2024</p>
          <p className="work-exp-line">Karnataka, India</p>
          <a
          
            className="work-cert-link"
            href="https://drive.google.com/file/d/1oYlfqgsZKEmsLZ7Yh1Lk9lcL0uUZZ_eD/view"
            target="_blank"
            rel="noopener noreferrer"
          >
            VIEW CERTIFICATE
      
          </a>
        </div>

        <div className="work-exp-group">
          <h3 className="work-exp-sub">Role Overview</h3>
          <p className="work-exp-line">
            Worked as a UI/UX Designer, contributing to the design of digital
            content and an application focused on helping users reduce their
            screen time.
          </p>
        </div>

        <div className="work-exp-group">
          <h3 className="work-exp-sub">Responsibilities</h3>
          <ul className="work-exp-bullets">
            <li>Designed web posters based on the company&apos;s website.</li>
            <li>
              Designed an application to help users reduce their screen time on
              application software.
            </li>
            <li>
              Contributed to the visual design and development of digital content
              for the company.
            </li>
          </ul>
        </div>

        <div className="work-exp-group">
          <h3 className="work-exp-sub">Tools &amp; Development</h3>
          <p className="work-exp-line">
            During my experience, I learned about different application
            development and deployment tools used to create and deploy the
            application, including:
          </p>
          <p className="work-exp-line work-exp-tools">
            CodePen, Notepad, Tiiny.host, WebIntoApp, Google Drive.
          </p>
        </div>

        <div className="work-exp-group">
          <h3 className="work-exp-sub">Experience Summary</h3>
          <p className="work-exp-line">
            This experience allowed me to develop practical skills in UI/UX
            design while gaining exposure to application development, deployment,
            and digital content creation.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Work;