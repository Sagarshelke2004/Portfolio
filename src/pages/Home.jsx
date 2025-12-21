import { useState } from "react";

import { motion } from "framer-motion";

import "./Home.css";

export default function Home() {

    const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    { name: "HTML", level: "Advanced" },
    { name: "CSS", level: "Advanced" },
    { name: "JavaScript", level: "Intermediate" },
    { name: "React", level: "Intermediate" },
    { name: "Node.js (Basic)", level: "Basic" },
    { name: "SQL / PL-SQL", level: "Intermediate" },
  ];

  const hobbies = [
    "Coding & Learning New Tech",
    "UI Design",
    "Traveling",
    " Playing Cricket",
    
  ];

  return (
    <>

      {/* Navbar */}
      
      <motion.nav
  className="navbar"
  initial={{ y: -60, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.6 }}
>
  <h2 className="logo">Portfolio</h2>

  <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
    <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
    <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
    <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
    <li><a href="#project" onClick={() => setMenuOpen(false)}>Project</a></li>
    <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
  </ul>

  {/* ☰ Hamburger */}
  <button
    className="menu"
    onClick={() => setMenuOpen(prev => !prev)}
    aria-label="Toggle menu"
  >
    ☰
  </button>
</motion.nav>
      {/* Hero Section */}
      <section className="container" id="home">
        <motion.h1
          className="title"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Hi, I’m <span>Sagar Shelke</span>
        </motion.h1>

        <motion.p
          className="subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Java Full Stack Developer building scalable and modern web applications
        </motion.p>

    
        <div className="resume-actions">

  {/* View Resume – already working */}
  <a
    href="/Sagar Resume pdf.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="resume-link"
  >
    <motion.button
      className="btn"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      View My Resume
    </motion.button>
  </a>

  {/* Download Resume – NEW */}
  <a
    href="/Sagar_Resume.pdf"
    download
    className="resume-link"
  >
    <motion.button
      className="btn btn-outline"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      Download Resume
    </motion.button>
  </a>

</div>

        
        </section>
{/* About Section below Hero */}
<section className="about-section py-12 bg-gray-50" id="about">
  <motion.h2
    className="text-3xl font-bold text-center text-gray-800 mb-6"
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
  >
    About Me
  </motion.h2>

  <motion.p
    className="max-w-3xl mx-auto text-center text-gray-700 text-lg leading-relaxed"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.2 }}
  >
    I am <strong>Sagar Shelke</strong>, a passionate Java Full Stack Developer
    with experience in building modern, responsive web applications. I enjoy
    learning new technologies, creating clean and scalable code, and delivering
    user-friendly interfaces. My goal is to develop high-quality solutions that
    provide excellent user experiences.
  </motion.p>

  <motion.p
    className="max-w-2xl mx-auto text-center text-gray-600 text-base mt-4"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.4 }}
  >
    I specialize in technologies like <strong>HTML, CSS, JavaScript, React, Node.js, SQL/PL-SQL</strong> and enjoy building projects that solve real-world problems.
  </motion.p>
</section>

      

    {/* Skills Section */}
<section className="skills-section" id="skills">
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
  >
    Technical Skills
  </motion.h2>

  <p className="skills-desc">
    Technologies I use to build modern and scalable web applications
  </p>

  <div className="skills-grid">
    {[
      { name: "HTML", level: "Advanced" },
      { name: "CSS", level: "Advanced" },
      { name: "JavaScript", level: "Intermediate" },
      { name: "React", level: "Intermediate" },
      { name: "Node.js", level: "Basic" },
      { name: "SQL / PL-SQL", level: "Intermediate" },
      { name: "C", level: "Intermediate" },
      { name: "C++", level: "Intermediate" },
    ].map((skill, index) => (
      <motion.div
        key={index}
        className="skill-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.15 }}
        whileHover={{ scale: 1.08 }}
      >
        <h3>{skill.name}</h3>
        <span className={`skill-level ${skill.level.toLowerCase()}`}>
          {skill.level}
        </span>
      </motion.div>
    ))}
  </div>
</section>



      {/* Hobbies Section */}
      <section className="hobbies-section" id="hobbies">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hobbies & Interests
        </motion.h2>

        <div className="hobbies-grid">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={index}
              className="hobby-card"
              whileHover={{ scale: 1.08 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {hobby}
            </motion.div>
          ))}
        </div>
      </section>
      {/* Project Section */}
<section className="project-section" id="project">
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    Projects
  </motion.h2>

  <motion.div
    className="project-card"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
  >
    <h3>Tours & Travels Website</h3>

    <p className="project-desc">
      A responsive Tours & Travels web application designed to showcase travel
      packages, destinations, and booking details with a clean and user-friendly
      interface.
    </p>
    <ul className="project-points">
      <li>Responsive UI for all devices</li>
      <li>Clean and modern design</li>
      <li>User-friendly navigation</li>
      <li>Focused on real-world travel business use</li>
    </ul>
  </motion.div>
</section>
{/* Contact Section */}
<section className="contact-section" id="contact">
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
  >
   Contact Me
  </motion.h2>

  <p className="contact-subtitle">
  </p>

  <motion.div
    className="contact-container"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
  >
    <div className="contact-item">
      <span>Email</span>
      <p>
        <a href="mailto:sagar@example.com" target="_blank" rel="noreferrer">
         sagarshelke104@gmail.com
        </a>
      </p>
    </div>

    <div className="contact-item">
      <span>LinkedIn</span>
      <p>
        <a
          href="https://www.linkedin.com/in/sagar-shelke-aa76a42b6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
          target="_blank"
          rel="noreferrer"
        >
          linkedin.com/in/your-linkedin
        </a>
      </p>
    </div>

    <div className="contact-item">
      <span>GitHub</span>
      <p>
        <a
          href="https://github.com/Sagarshelke2004"
          target="_blank"
          rel="noreferrer"
        >
          github.com/your-github
        </a>
      </p>
    </div>

    <div className="contact-item">
      <span>Mobile</span>
      <p>
        <a href="tel:+91XXXXXXXXXX">+91 9022388737</a>
      </p>
    </div>
  </motion.div>
</section>



      


    </>
  );
}
