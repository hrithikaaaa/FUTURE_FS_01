function Contact() {
  return (
    <section id="contact" className="section" data-aos="fade-up">

      <h2>Contact Me</h2>

      <form className="contact-form">

        <input type="text" placeholder="Your Name" required />

        <input type="email" placeholder="Your Email" required />

        <textarea placeholder="Your Message" rows="5" required />

        <button className="btn">Send Message</button>

      </form>

    </section>
  );
}

export default Contact;