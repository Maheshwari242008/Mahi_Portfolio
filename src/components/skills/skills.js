import React, { useState } from "react";
import "./skills.css";
import css from '../../assets/css2.png';
import html from '../../assets/html2.png';
import java from '../../assets/java2.png';
import react from '../../assets/react.jpg';
import js from '../../assets/js.jpg';
import git from '../../assets/gitt.png';
import github from '../../assets/githubb.jpg';
import python from '../../assets/python.jpg';
import sql from '../../assets/sql.jpg';
import c from '../../assets/c.svg';
import cpp from '../../assets/cpp.svg';
import plsql from '../../assets/plsql.svg';
import figma from '../../assets/figma.svg';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const skills = [
    // Programming Languages
    { name: "C", category: "Languages", image: c },
    { name: "C++", category: "Languages", image: cpp },
    { name: "Java", category: "Languages", image: java },
    { name: "Python", category: "Languages", image: python },

    // Frontend
    { name: "HTML", category: "Frontend", image: html },
    { name: "CSS", category: "Frontend", image: css },
    { name: "JavaScript", category: "Frontend", image: js },
    { name: "React.js", category: "Frontend", image: react },

    // Database
    { name: "SQL", category: "Database", image: sql },
    { name: "PL/SQL", category: "Database", image: plsql },

    // Tools & Technologies
    { name: "Git", category: "Tools", image: git },
    { name: "GitHub", category: "Tools", image: github },
    { name: "Figma", category: "Tools", image: figma },
  ];

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <h2 className="skills-title">Technical Skills</h2>

        <div className="skill-filters">
          <button
            className={activeCategory === "All" ? "active" : ""}
            onClick={() => setActiveCategory("All")}
          >
            All
          </button>

          <button
            className={activeCategory === "Frontend" ? "active" : ""}
            onClick={() => setActiveCategory("Frontend")}
          >
            Frontend
          </button>

          <button
            className={activeCategory === "Languages" ? "active" : ""}
            onClick={() => setActiveCategory("Languages")}
          >
            Languages
          </button>

          <button
            className={activeCategory === "Database" ? "active" : ""}
            onClick={() => setActiveCategory("Database")}
          >
            Database
          </button>

          <button
            className={activeCategory === "Tools" ? "active" : ""}
            onClick={() => setActiveCategory("Tools")}
          >
            Tools & Technologies
          </button>
        </div>

        <div className="skills-grid">
            {filteredSkills.map((skill, index) => (
              <div key={index} className="skill-card">
                <img
                  src={skill.image}
                  alt={skill.name}
                  className="skill-image"
                />
                <h4>{skill.name}</h4>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;