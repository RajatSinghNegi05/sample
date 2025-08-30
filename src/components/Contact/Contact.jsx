import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import "./Contact.css";
import contactME from '../../assets/contact.Webp'

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-box">
        {/* Left side: Image + social */}
        <div className="contact-left">
          <div className="contact-img">
            <img src={contactME}/>
          </div>
          <div className="contact-social">
            <a href="https://github.com/your-username" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/in/your-username" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://twitter.com/your-username" target="_blank" rel="noreferrer">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Right side: Form */}
        <div className="contact-right">
          <h2>Contact Me</h2>
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit" className="btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
