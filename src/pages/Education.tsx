// Education page component displaying academic qualifications and timeline
function Education() {
  // Ordered list of academic milestones from high school through postgraduate study
  const educationHistory = [
    {
      qualification: "10th",
      institution: "Delhi Public School Ghaziabad Vasundhara",
      period: "2018 – 2019",
      location: "Delhi, India",
    },
    {
      qualification: "12th",
      institution: "CBSE Delhi",
      period: "2020 – 2021",
      location: "Delhi, India",
    },
    {
      qualification: "B.Tech Computer and Communication Engineering",
      institution: "Manipal University Jaipur",
      period: "2021 – 2025",
      location: "Jaipur, India",
    },
    {
      qualification: "Interaction and Experience Design (IX/UX)",
      institution: "University of Limerick",
      period: "2026 – 2027",
      location: "Limerick, Ireland",
    },
  ];

  return (
    <main className="education-page">
      {/* Hero Section: Eyebrow label, page title, and academic overview */}
      <section className="education-hero">
        <span className="education-eyebrow">ACADEMIC EXPERIENCE</span>
        <h1>My Education</h1>
        <p className="education-intro">
          My academic journey has given me a foundation in technology and the
          opportunity to explore my interests in creative fields.
        </p>
      </section>

      {/* Education List: Renders each qualification as an <article> card */}
      <section className="education-list">
        {educationHistory.map((item) => (
          // Combine institution and period to create a guaranteed unique React key
          <article
            className="education-entry"
            key={`${item.institution}-${item.period}`}
          >
            <p className="education-qualification">{item.qualification}</p>
            <h2 className="education-institution">{item.institution}</h2>
            <p className="education-meta">{item.period}</p>
            {/* Conditionally render location only if provided */}
            {item.location && (
              <p className="education-meta">{item.location}</p>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}

// Export Education component for use in the main application router
export default Education;