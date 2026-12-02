import React from "react";
import "./home.css";
// import profile2 from "../../assets/photo.jpg"; // your image
import profile from "../../assets/photo.jpg";
import { FaLinkedin, FaJava, FaPython } from "react-icons/fa";
import { SiMysql, SiFigma, SiReact } from "react-icons/si";
const Home = () => {
  return (
    <section className="home" id="home">
      <div className="home-container">

        {/* Left Side */}
        <div className="home-content">
          <p className="greeting">👋 Hello, I'm</p>

          <h1 className="home-name">
            Maheshwari <br />
            Raccha
          </h1>

          <h2 className="home-role">
            Software Developer
          </h2>

          <p className="home-description">
            Computer Science student passionate about web development,
            software engineering and creating intuitive digital experiences.
            I enjoy building responsive applications, learning new
            technologies and solving real-world problems through code.
          </p>

          <div className="home-buttons">
            <a href="#contact" className="btn-primary">
              Contact Me
            </a>

            <a href="#about" className="btn-secondary">
              About Me
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="home-image">

          <div className="floating-icon java">
            <FaJava />
          </div>

          <div className="floating-icon react">
            <SiReact />
          </div>

          <div className="floating-icon spring">
            <FaPython />
          </div>

          <div className="floating-icon mysql">
            <SiMysql />
          </div>

          <div className="floating-icon mongodb">
            <SiFigma />
          </div>
          
          <div className="floating-icon linkedin">
            <FaLinkedin />
          </div>


          <img src={profile} alt="Maheshwari Raccha" />
        </div>
      </div>
    </section>
  );
};

export default Home;