"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useParams } from "next/navigation";
import { Role } from "@/config/profile";

export default function WorkExperience() {
  const { profile, t } = useLanguage();

  const params = useParams();

  const currentRole = params.role as Role;

  const getWorkExperience = (role: string) => {
    return profile.workExperience?.filter((item) => item?.roles?.includes(role)) ?? []
  }

  if (!profile.workExperience || profile.workExperience.length === 0) {
    return null;
  }
  const workExperienceList = getWorkExperience(currentRole);

  const parseBadgeList = (str?: string) => {
    if (!str) return [];
    return str
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  };

  return (
    <section id="experience">
      <div className="container">
        <h2 className="section-title lightning-text">{t("experience", "title")}</h2>

        <div className="experience-timeline">
          {workExperienceList.map((exp, idx) => (
            <div key={idx} className="glass-card experience-card">
              <div className="exp-header">
                <div className="exp-company-group">
                  <h3 className="exp-company">
                    {t("company", "translation")}: {exp.company}
                  </h3>
                  {exp.position && (
                    <div className="exp-position">
                      <span>{t("position", "translation")}: {exp.position}</span>
                    </div>
                  )}
                </div>
                {exp.duration && (
                  <span className="exp-duration">{exp.duration}</span>
                )}
              </div>

              {exp.projects && exp.projects.length > 0 && (
                <div className="exp-projects-container">
                  {exp.projects.map((proj, pIdx) => {
                    const techList = parseBadgeList(proj.technologies);
                    const libList = parseBadgeList(proj.libraries);

                    return (
                      <div key={pIdx} className="exp-project-card">
                        {proj.name && (
                          <h4 className="exp-project-title">
                            <span>{t("project", "translation")}: </span> {proj.name}
                          </h4>
                        )}

                        {proj.responsibilities && proj.responsibilities.length > 0 && (
                          <ul className="exp-responsibilities">
                            {proj.responsibilities.map((resp, rIdx) => (
                              <li key={rIdx} className="exp-responsibility-item">
                                {resp}
                              </li>
                            ))}
                          </ul>
                        )}

                        {(techList.length > 0 || libList.length > 0) && (
                          <div className="exp-tags-wrapper">
                            {techList.length > 0 && (
                              <div className="exp-tag-group">
                                <span className="exp-tag-label">{t("experience", "technologies")}</span>
                                {techList.map((tech, tIdx) => (
                                  <span key={tIdx} className="tech-badge">
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            )}

                            {libList.length > 0 && (
                              <div className="exp-tag-group">
                                <span className="exp-tag-label">{t("experience", "libraries")}</span>
                                {libList.map((lib, lIdx) => (
                                  <span key={lIdx} className="library-badge">
                                    {lib}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
