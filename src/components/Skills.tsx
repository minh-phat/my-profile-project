"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Skills() {
  const { profile, t, tCategory } = useLanguage();

  const categories = {
    frontend: tCategory("frontend"),
    backend: tCategory("backend"),
    tools: tCategory("tools")
  };

  const getSkillsByCategory = (category: string) => {
    return profile.skills.filter(skill => skill.category === category);
  };

  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title lightning-text-purple">{t("skills", "title")}</h2>

        <div className="skills-grid">
          {Object.entries(categories).map(([key, label]) => (
            <div key={key} className="glass-card skill-category-card">
              <h3 className="skill-cat-title">{label}</h3>
              <div className="skills-list">
                {getSkillsByCategory(key).map((skill, idx) => (
                  <div key={idx} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      {/* <span className="skill-percentage">{skill.level}%</span> */}
                    </div>
                    {/* <div className="skill-bar-bg">
                      <div
                        className="skill-bar-fill"
                        style={{
                          width: `${skill.level}%`,
                          background: key === "frontend"
                            ? "linear-gradient(90deg, var(--accent-purple), var(--accent-electric))"
                            : "linear-gradient(90deg, var(--accent-electric), var(--accent-purple))"
                        }}
                      />
                    </div> */}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}