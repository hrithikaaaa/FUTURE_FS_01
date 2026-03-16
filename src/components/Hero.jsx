import { FaGithub, FaLinkedin } from "react-icons/fa";
function Hero() {
  return (
    <section className="hero" data-aos="fade-up">

      

      <h1 className="hero-title">Hi, I'm Hrithika</h1>

      <h3 className="hero-role">
        Full Stack Developer | React | Machine Learning
      </h3>

      <p className="hero-desc">
        I build scalable web applications and intelligent systems
        that solve real-world problems.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="btn">View Projects</a>
        <a href="#contact" className="btn-outline">Contact Me</a>
      </div>

     <div className="social-links">

<a href="https://github.com/hrithikaaaa">
<FaGithub size={28}/>
</a>

<a href="https://www.linkedin.com/in/hrithika-vl-48a234293/">
<FaLinkedin size={28}/>
</a>

</div>

    </section>
  );
}

export default Hero;