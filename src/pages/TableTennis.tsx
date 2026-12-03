import "./ProjectDetail.css";

// TableTennis case study page showcasing the Autodesk Maya 3D modelling and animation project
function TableTennis() {
  // Base path from Vite ("./" or "/New-Portfolio/") so assets resolve properly on GitHub Pages
  const base = import.meta.env.BASE_URL;

  return (
    <main className="project-page">
      {/* Project title and discipline/tool metadata subtitle */}
      <h1 className="project-title">Table Tennis — A Study of Motion</h1>
      <p className="project-subtitle-small">
        3D Modelling · Character/Object Animation · Autodesk Maya
      </p>

      {/* Main rendered hero image; `encodeURI` safely encodes spaces in file paths */}
      <div className="project-hero-media">
        <img
          src={encodeURI(`${base}images/motion.png`)}
          alt="Table tennis 3D rendered scene"
        />
      </div>

      {/* Section 01: Project summary and focus on timing, spacing, and bounce physics */}
      <section className="project-section">
        <h2 className="project-section-heading">01.Project Overview</h2>
        <p className="project-text">
          A 3D modelling and animation project created using Autodesk Maya. The
          project involved building a table-tennis scene and animating the
          movement of a ball and paddle to create a recognisable playing
          sequence.
        </p>
        <p className="project-text">
          The main focus was on object movement, timing, spacing and creating a
          believable bouncing motion.
        </p>
      </section>

      {/* Section 02: 3D scene construction, materials, and viewport/wireframe captures */}
      <section className="project-section">
        <h2 className="project-section-heading">02.Scene Modelling</h2>
        <p className="project-text">
          The scene was constructed using basic 3D geometry, including the
          table, legs, net, paddle and ball. Materials and colours were applied
          to distinguish the different elements and give the scene a finished
          appearance.
        </p>

        {/* Two-column viewport screenshots lazy-loaded below the fold */}
        <div className="project-two-col-images">
          <img
            src={encodeURI(`${base}images/model 1.png`)}
            alt="Autodesk Maya four-view orthographic scene layout"
            loading="lazy"
          />
          <img
            src={encodeURI(`${base}images/model 2.png`)}
            alt="Autodesk Maya shaded wireframe close-up of paddle and ball"
            loading="lazy"
          />
        </div>
      </section>

      {/* Section 03: Keyframing, easing/arcs, 720-frame / 24 fps timing, and Graph Editor curves */}
      <section className="project-section">
        <h2 className="project-section-heading">03.Animation Process</h2>
        <p className="project-text">
          The animation focused on the interaction between the paddle and the
          ball. Keyframes were used to control the ball's movement, with
          particular attention to its trajectory, bounce, timing and changes in
          speed.
        </p>
        <p className="project-text">
          The aim was to create a more natural movement by controlling the
          spacing between keyframes and allowing the ball to slow near the peak
          of its trajectory before accelerating as it falls. It has 720 frames
          and 24 fps.
        </p>

        {/* Maya Graph Editor screenshot showing motion curves for the ball */}
        <div className="project-graph-media">
          <img
            src={encodeURI(`${base}images/graph.png`)}
            alt="Autodesk Maya Graph Editor curves for PingPong_ball"
            loading="lazy"
          />
        </div>
      </section>

      {/* Section 04: Final rendered 30-second (720 frames @ 24 fps) animation sequence */}
      <section className="project-section">
        <h2 className="project-section-heading">04.Final Animation</h2>
        <p className="project-text">
          The completed scene brings together the modelling, materials,
          lighting and animation work in a rendered table-tennis sequence.
        </p>

        {/* `preload="metadata"` avoids downloading the full MP4 until playback begins */}
        <div className="project-video-box">
          <video controls playsInline preload="metadata">
            <source
              src={encodeURI(`${base}videos/table tennis animation.mp4`)}
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>
    </main>
  );
}

// Export TableTennis component for routing in the portfolio app
export default TableTennis;