import React from "react";
import "./About.css";
import aboutImg from "../../assets/img1.avif"; 

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-box">
        <div className="about-top">

          <div className="about-img">
            <img src={aboutImg} alt="About Me" />
          </div>

          <div className="about-text">
            <h1>
              About <span>Me</span>
            </h1>
            <p>
              I’m a passionate <span className="prof">Web Developer</span> who
              enjoys creating clean, responsive, and engaging web applications.
            </p>
            <p>
              My goal is to deliver modern, user-friendly designs backed by
              high-quality code.
            </p>
          </div>
        </div>
        
        <div className="social-container">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-github"></i>
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-linkedin"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
