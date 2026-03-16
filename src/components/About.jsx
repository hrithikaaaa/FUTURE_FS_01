function About() {
  return (
    <section id="about" className="section" data-aos="fade-up">

      <h2>About Me</h2>

      <p className="about-text">
        I am a passionate Full Stack Developer skilled in building modern web
        applications using React, Node.js, and Laravel. I enjoy solving
        real-world problems through technology.
      </p>

      <div className="skills">

        <div className="skill-card">
          <h3>Frontend</h3>
          <p>React, JavaScript, HTML, CSS, Bootstrap</p>
        </div>

        <div className="skill-card">
          <h3>Backend</h3>
          <p>Node.js, Express, Laravel</p>
        </div>

        <div className="skill-card">
          <h3>Database</h3>
          <p>MySQL, MongoDB</p>
        </div>

      </div>

    </section>
  );
}

export default About;