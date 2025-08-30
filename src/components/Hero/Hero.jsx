import React from "react";
import "./Hero.css";
import profileImg from "../../assets/img2.avif";


const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-box">
        <div className="hero-top">
          <div className="hero-text">
            <h1>
              Hello, I'm <span>Rajat Singh Negi</span>
            </h1>
            <p>
              I’m a passionate <span className="prof">Web Developer</span>{" "}
              creating modern, responsive, and user-friendly web applications.
            </p>
            <p>
              I love bringing ideas to life with clean code and beautiful
              designs.
            </p>
          </div>

          <div className="hero-img">
            <img src={profileImg} alt="Profile" />
          </div>
        </div>

        <div className="skills-container">
          <h2 className="skills-title">Skills & Tools</h2>
          <div className="skills-grid">
            <div className="skill-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
                alt="HTML"
              />
              <p>HTML</p>
            </div>
            <div className="skill-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
                alt="CSS"
              />
              <p>CSS</p>
            </div>
            <div className="skill-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
                alt="JavaScript"
              />
              <p>JavaScript</p>
            </div>
            <div className="skill-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                alt="React"
              />
              <p>React</p>
            </div>
            <div className="skill-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"
                alt="Bootstrap"
              />
              <p>Bootstrap</p>
            </div>
            <div className="skill-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
                alt="Figma"
              />
              <p>Figma</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
