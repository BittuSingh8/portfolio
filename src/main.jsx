import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import "./style.css";

const skills = [
  "Java",
  "Spring Boot",
  "React",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Bootstrap",
  "Git",
  "GitHub",
];

const projects = [
  {
    number: "01",
    title: "HireSense",
    description:
      "AI-powered job portal with job discovery, profiles and resume-based matching.",
    tech: "React • Java • Spring Boot • MySQL",
    link: "#",
  },
  {
    number: "02",
    title: "Food Delivery",
    description:
      "Responsive food delivery website with modern UI, restaurant browsing and user-friendly experience.",
    tech: "React • JavaScript • CSS",
    link: "https://fooddelivery-coral.vercel.app/",
  },
  {
    number: "03",
    title: "Personal Portfolio",
    description:
      "Responsive developer portfolio with modern UI, animations and contact integration.",
    tech: "React • Vite • CSS • Framer Motion",
    link: "#home",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const receiverEmail = "bittusingh438822@gmail.com";

    const subject =
      form.subject.trim() || "Portfolio Contact Message";

    const body = `Hello Bittu,

Name: ${form.name}
Email: ${form.email}

Message:
${form.message}

Regards,
${form.name}`;

    const gmailUrl =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      "&to=" +
      encodeURIComponent(receiverEmail) +
      "&su=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    window.open(gmailUrl, "_blank");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">

        <a
          href="#home"
          className="logo"
          onClick={closeMenu}
        >
          Bittu<span>.dev</span>
        </a>

        <button
          type="button"
          className="menu-button"
          onClick={() =>
            setMenuOpen((previous) => !previous)
          }
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          ?
        </button>

        <div
          className={`nav-links ${
            menuOpen ? "show" : ""
          }`}
        >
          <a href="#home" onClick={closeMenu}>
            Home
          </a>

          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>

          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>

          <a href="#education" onClick={closeMenu}>
            Education
          </a>

          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </div>
      </nav>

      <main>

        {/* HERO */}
        <section id="home" className="hero">

          <motion.div
            className="hero-content"
            initial={{
              opacity: 0,
              y: 35,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
            }}
          >

            <p className="tag">
              CSE STUDENT • REACT FRONTEND DEVELOPER
            </p>

            <h1>
              Building modern
              <br />
              <span>digital experiences.</span>
            </h1>

            <p className="hero-description">
              Hi, I'm Bittu Singh. I create responsive,
              user-friendly web interfaces using React.js
              and modern frontend technologies.
            </p>

            <div className="hero-buttons">

              <a
                href="#projects"
                className="btn primary"
              >
                View My Work
                <span>?</span>
              </a>

              <a
                href="/resume.pdf"
                className="btn"
                download="Bittu_Singh_Resume.pdf"
              >
                Download Resume
                <span>?</span>
              </a>

            </div>

          </motion.div>

          {/* PROFILE IMAGE */}
          <motion.div
            className="profile-container"
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
            }}
          >

            <div className="profile-glow"></div>

            <div className="profile-ring">

              <img
                src="/profile.jpeg"
                alt="Bittu Singh"
                className="profile-image"
              />

            </div>

            <div className="profile-badge">

              <span className="status-dot"></span>

              Available for opportunities

            </div>

          </motion.div>

        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="section"
        >

          <p className="eyebrow">
            01 — ABOUT
          </p>

          <h2>
            Turning ideas into{" "}
            <span>clean interfaces.</span>
          </h2>

          <div className="about-content">

            <div className="about-image-wrapper">

              <img
                src="/profile.jpeg"
                alt="Bittu Singh"
                className="about-image"
              />

            </div>

            <div className="about-text">

              <p className="section-description">
                Hello! I’m Bittu Singh, a Computer Science
                and Engineering student passionate about
                software development, modern web technologies,
                and problem-solving.
              </p>

              <p className="section-description">
                I enjoy turning ideas into clean, responsive,
                and user-friendly digital solutions. My
                technical interests include Java, Spring Boot,
                SQL, HTML, CSS, JavaScript, React.js, Git,
                and GitHub.
              </p>

              <p className="section-description">
                I believe the best way to learn technology is
                by building real-world projects, understanding
                how systems work, and continuously improving
                my skills.
              </p>

              <p className="section-description">
                I am currently looking for opportunities where
                I can contribute to a professional team, gain
                practical experience, and grow as a skilled
                Software Developer.
              </p>

            </div>

          </div>

        </section>

        {/* SKILLS */}
        <section
          id="skills"
          className="section"
        >

          <p className="eyebrow">
            02 — SKILLS
          </p>

          <h2>
            My technical{" "}
            <span>toolkit.</span>
          </h2>

          <div className="skills-grid">

            {skills.map((skill) => (

              <motion.div
                className="skill-card"
                key={skill}
                whileHover={{
                  y: -5,
                }}
                transition={{
                  duration: 0.2,
                }}
              >

                <div className="skill-icon">
                  &lt;/&gt;
                </div>

                <span>
                  {skill}
                </span>

              </motion.div>

            ))}

          </div>

        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          className="section"
        >

          <p className="eyebrow">
            03 — PROJECTS
          </p>

          <h2>
            Selected{" "}
            <span>work.</span>
          </h2>

          <div className="projects-grid">

            {projects.map((project) => (

              <motion.article
                className="project-card"
                key={project.title}
                whileHover={{
                  y: -8,
                }}
                transition={{
                  duration: 0.25,
                }}
              >

                <div className="project-number">
                  {project.number}
                </div>

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>

                <small>
                  {project.tech}
                </small>

                {project.link !== "#" ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Project
                    <span>?</span>
                  </a>
                ) : (
                  <a href="#contact">
                    Discuss Project
                    <span>?</span>
                  </a>
                )}

              </motion.article>

            ))}

          </div>

        </section>

        {/* EDUCATION */}
        <section
          id="education"
          className="section"
        >

          <p className="eyebrow">
            04 — EDUCATION
          </p>

          <div className="education-card">

            <div>

              <h3>
                Bachelor of Technology —
                Computer Science
              </h3>

              <p>
                Rajiv Gandhi Proudyogiki
                Vishwavidyalaya (RGPV), Bhopal
              </p>

            </div>

            <strong>
              2026
            </strong>

          </div>

        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="section contact-section"
        >

          <p className="eyebrow">
            05 — CONTACT
          </p>

          <h2>
            Let's build something{" "}
            <span>great.</span>
          </h2>

          <div className="contact-container">

            {/* CONTACT INFORMATION */}
            <div className="contact-info">

              <p className="section-description">
                Have a job opportunity, project or
                collaboration in mind? Send me a message
                and I'll get back to you.
              </p>

              <div className="contact-profile">

                <img
                  src="/profile.jpeg"
                  alt="Bittu Singh"
                  className="contact-profile-image"
                />

                <div>

                  <h3>
                    Bittu Singh
                  </h3>

                  <p>
                    Software Developer
                  </p>

                </div>

              </div>

              <div className="contact-links">

                <a href="mailto:bittusingh438822@gmail.com">

                  <span className="contact-icon">
                    @
                  </span>

                  bittusingh438822@gmail.com

                </a>

                <a
                  href="https://github.com/BittuSingh8"
                  target="_blank"
                  rel="noreferrer"
                >

                  <span className="contact-icon">
                    GH
                  </span>

                  GitHub

                </a>

                <a
                  href="https://www.linkedin.com/in/bittusingh7355/"
                  target="_blank"
                  rel="noreferrer"
                >

                  <span className="contact-icon">
                    in
                  </span>

                  LinkedIn

                </a>

              </div>

            </div>

            {/* CONTACT FORM */}
            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                required
              />

              <textarea
                name="message"
                rows="6"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>

              <button
                type="submit"
                className="btn primary"
              >
                Send Message
                <span>?</span>
              </button>

            </form>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer>

        <p>
          © 2026 Bittu.dev • React Frontend Developer
        </p>

      </footer>

    </div>
  );
}

createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);