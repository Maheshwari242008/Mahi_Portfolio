import React, { useState } from "react";
import "./exp.css";
import image from '../../assets/expp.avif';

// Add your Movie Streaming UI Figma link here when it is ready
const MOVIE_UI_LINK = "";

const projects = [
  {
    id: "project1",
    tab: "📋 Kaarya-Siddhi",
    title: "📋 Kaarya-Siddhi - Task Management App",
    stack: ["Task Management", "Team Project", "Internship"],
    description:
      "Task management application built as a team during my internship at the Central Railway DRM Office, Solapur, based on the office's requirement.",
    points: [
      "Built during my internship (May 2026 - August 2026).",
      "Developed as part of a team for the Central Railway DRM Office, Solapur.",
      "Designed to help manage and track tasks in the office.",
    ],
    link: "",
    linkText: "",
  },
  {
    id: "project2",
    tab: "🍔 Smart Canteen",
    title: "🍔 Smart Canteen Billing System",
    stack: ["Java", "Advanced Java", "JDBC", "MySQL"],
    description:
      "Desktop-based canteen management application that automates billing and improves order processing efficiency.",
    points: [
      "Automated the billing process.",
      "Managed menu items.",
      "Generated invoices.",
      "Improved order processing efficiency.",
    ],
    link: "https://github.com/Maheshwari242008/Smart-Canteen-Billing-System.git",
    linkText: "View on GitHub",
  },
  {
    id: "project3",
    tab: "📝 Quiz Management",
    title: "📝 Quiz Management - Figma Design",
    stack: ["Figma", "UI/UX Design"],
    description:
      "User interface design for a quiz management system, created in Figma.",
    points: [
      "Designed the quiz management screens in Figma.",
      "Focused on a clean, user-friendly layout and navigation.",
    ],
    link: "https://www.figma.com/design/oQKROLgrt5HF9LUn0iSfzu/Practical-10?t=aAmOt8rczZiKgFqM-0",
    linkText: "View Design",
  },
  {
    id: "project4",
    tab: "🎬 Movie Streaming UI",
    title: "🎬 Movie Streaming UI Design",
    stack: ["Figma", "UI/UX Design"],
    description:
      "Modern movie streaming platform interface designed in Figma.",
    points: [
      "Created responsive layouts and user-friendly navigation.",
      "Designed movie browsing screens.",
      "Built visually appealing UI components.",
    ],
    link: MOVIE_UI_LINK,
    linkText: "View Design",
  },
];

const Experience = () => {
  const [activeProject, setActiveProject] = useState("project1");
  const current = projects.find((p) => p.id === activeProject);

  return (
    <section className="experience" id="experience">
      <div className="experience-container">
        <h2 className="experience-title">Experience & Projects</h2>

        <div className="company-card">
            <div className="img">
                <div className="left">
                  <h3 id="name">Intern</h3>
                  <h4 id="name2">Central Railway, DRM Office, Solapur</h4>
                  <span className="timeline">
                    May 2026 - August 2026
                  </span>
                  <p className="exp-tagline">
                    Worked in a team to build Kaarya-Siddhi, a task
                    management application for the office.
                  </p>
                </div>

                <div className="right">
                  <img src={image} alt="expimage"/>
                </div>
            </div>

          {/* Project Buttons */}
          <div className="project-tabs">
            {projects.map((p) => (
              <button
                key={p.id}
                className={activeProject === p.id ? "active" : ""}
                onClick={() => setActiveProject(p.id)}
              >
                {p.tab}
              </button>
            ))}
          </div>

          {/* Active Project */}
          <div className="project-card">
            <h3>{current.title}</h3>

            <div className="tech-stack">
              {current.stack.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>

            <p>{current.description}</p>

            <ul>
              {current.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>

            {current.link ? (
              <a
                className="project-link"
                href={current.link}
                target="_blank"
                rel="noreferrer"
              >
                {current.linkText} →
              </a>
            ) : current.linkText ? (
              <span className="project-link disabled">Link coming soon</span>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
