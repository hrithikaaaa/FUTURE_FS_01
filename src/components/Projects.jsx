function Projects() {

 const projects = [
  {
    title: "Fake Job Scam Predictor",
    desc: "Machine learning web app using Logistic Regression to detect fraudulent job postings."
  },
  {
    title: "BookMyShow 2.0",
    desc: "React-based movie ticket booking platform with seat selection."
  },
  {
    title: "DisasterBuddy",
    desc: "Disaster relief and missing person finder platform."
  },
  {
    title: "Medicine Tracker Website",
    desc: "Web application that helps users track medicines, dosage schedules, and reminders."
  },
  {
    title: "Ideal Café Website",
    desc: "Responsive restaurant website showcasing menu, location, and services."
  },
  {
    title: "Python Game using Pygame",
    desc: "Interactive 2D game developed using Python and Pygame with keyboard controls and real-time gameplay."
  }
];

  return (
    <section id="projects" className="section">

      <h2>Projects</h2>

      <div className="project-grid">

        {projects.map((p, index) => (
          <div className="project-card" key={index} data-aos="zoom-in">

            <h3>{p.title}</h3>
            <p>{p.desc}</p>

            <button className="btn">View Code</button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;