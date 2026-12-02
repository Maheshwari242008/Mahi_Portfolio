import React from "react";
import "./about.css";
import profileImage from "../../assets/pf2.jpg"; // Update path as needed

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>

        <div className="about-layout">
          {/* Left Side Content */}
          <div className="about-content" >
            <h3 id="name">Maheshwari Raccha</h3>
            <h4>Software Developer</h4>

            <p className="about-description">
              I'm a Computer Science student with a strong interest in
              software development and web technologies. My journey in
              programming started with C and Java, and I am currently
              expanding my skills in JavaScript, React and modern web
              development. I enjoy building responsive, user-friendly
              applications that solve real-world problems.
            </p>

            <div className="about-card">
              <h3>Internship Experience</h3>
              <p>
                Completed an internship at the Central Railway DRM Office,
                Solapur (May 2026 - August 2026), where I worked on
                Kaarya-Siddhi, a task management application.
              </p>
            </div>

            <div className="about-card">
              <h3>Education</h3>
              <p>
                <strong>Government Polytechnic, Solapur</strong>
              </p>
            </div>
          </div>

          {/* Right Side Image */}
          <div className="about-image">
            <img src={profileImage} alt="Maheshwari Raccha" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;