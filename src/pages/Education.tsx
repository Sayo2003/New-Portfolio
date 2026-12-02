function Education() {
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
      <section className="education-hero">
        <span className="education-eyebrow">ACADEMIC EXPERIENCE</span>
        <h1>My Education</h1>
        <p className="education-intro">
          My academic journey has given me a foundation in technology and the
          opportunity to explore my interests in creative fields.
        </p>
      </section>

      <section className="education-list">
        {educationHistory.map((item) => (
          <article
            className="education-entry"
            key={`${item.institution}-${item.period}`}
          >
            <p className="education-qualification">{item.qualification}</p>
            <h2 className="education-institution">{item.institution}</h2>
            <p className="education-meta">{item.period}</p>
            {item.location && (
              <p className="education-meta">{item.location}</p>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}

export default Education;