"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Projects() {
  const { profile, t } = useLanguage();

  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title lightning-text">{t("projects", "title")}</h2>

        <div className="projects-grid">
          {profile.projects.map((project, idx) => (
            <div key={idx} className="glass-card project-card">
              <div className="project-header">
                <span className="project-icon-top">⚡</span>
                <h3 className="project-title">{project.title}</h3>
              </div>

              <div className="project-role-badge">
                <span>{project.role}</span>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-tech-stack">
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-badge">{t}</span>
                ))}
              </div>

              <div className="project-links">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn"
                    title={t("projects", "sourceCode")}
                  >
                    <svg className="link-icon" viewBox="0 0 24 24" width="20" height="20">
                      <path fill="currentColor" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                    </svg>
                    {t("projects", "sourceCode")}
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn demo-btn"
                    title={t("projects", "liveDemo")}
                  >
                    <svg className="link-icon" viewBox="0 0 24 24" width="20" height="20">
                      <path fill="currentColor" d="M14 3h7v7h-2V6.414l-9.293 9.293-1.414-1.414L17.586 5H14V3zm-4 2H4v14h14v-6h2v8H2V3h8v2z" />
                    </svg>
                    {t("projects", "liveDemo")}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
