import React from "react";
import { FaGithub } from "react-icons/fa";
import "./Project.css"; // For styling


// Import images from assets
import educationImg from "../../assets/education.png";
import cafeImg from "../../assets/cafe.png";
import businessImg from "../../assets/business.png";

const projects = [
  {
    title: "Education Website",
    description: "A React-based educational platform with interactive UI and course pages.",
    tech: ["React", "CSS", "JavaScript"],
    img: educationImg,
    live: "https://your-live-link.com",
    code: "https://github.com/RajatSinghNegi05/Animnated-website-two-good-co"
  },
  {
    title: "Cafe Website",
    description: "A stylish cafe website built with HTML, CSS, and JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    img: cafeImg,
    live: "https://your-live-link.com",
    code: "https://github.com/RajatSinghNegi05/cafe-website"
  },
  {
    title: "Business Website",
    description: "A corporate-style business website with professional design.",
    tech: ["HTML", "CSS", "JavaScript"],
    img: businessImg,
    live: "https://your-live-link.com",
    code: "https://github.com/RajatSinghNegi05/Agency.ai"
  }
];


const Projects = () => {
  return (
    <section id="project" className="projects-section">
      <div className="projects-box">
    <h2>My Projects</h2>
    {projects.map((project, index) => (
      <div
        key={index}
        className={`project-row ${index % 2 !== 0 ? "reverse" : ""}`}
      >
        {/* Image */}
        <div className="project-image">
          <img src={project.img} alt={project.title} />
        </div>

        {/* Info */}
        <div className="project-info">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="tech-stack">
            {project.tech.map((t, i) => (
              <span key={i} className="tech">{t}</span>
            ))}
          </div>
          <div className="project-links">
            {/* <a href={project.live} target="_blank" rel="noreferrer" className="btn">
              Live Preview
            </a> */}
            <a href={project.code} target="_blank" rel="noreferrer" className="btn github">
              <FaGithub /> Source Code
            </a>
          </div>
        </div>
      </div>
    ))}
  </div>
    </section>
  );
};

export default Projects;
