import React from "react";
import "./footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <h2 className="footer-logo">
          Maheshwari Raccha<span>.</span>
        </h2>

        <p className="footer-text">
          Software Developer | React Learner | Problem Solver
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#exp">Experience & Projects</a>
          {/* <a href="#projects">Projects</a> */}
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-socials">

          <a
            href="https://github.com/Maheshwari242008"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/maheshwari-raccha"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          <a href="mailto:racchamaheshwari@gmail.com">
            <FaEnvelope />
          </a>

        </div>

        <a href="#home" className="scroll-top">
          <FaArrowUp />
        </a>

        <p className="copyright">
          © {new Date().getFullYear()} Maheshwari Raccha. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;