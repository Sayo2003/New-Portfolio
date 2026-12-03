// Contact page component displaying a simple heading and introductory message.
function Contact() {
  return (
    // Semantic <main> wrapper styled with shared ".inner-page" layout rules
    <main className="inner-page">
      {/* Primary page heading */}
      <h1>Contact Me</h1>
      {/* Supporting introductory copy */}
      <p>I'd love to hear from you.</p>
    </main>
  );
}

// Export the Contact component so it can be imported and routed in App.tsx
export default Contact;