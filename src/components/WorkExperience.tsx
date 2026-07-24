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
    return profile.workExperience?.filter((item) => item?.roles?.includes(role)) ?? [];
  };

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
    <section id="experience" className="py-10 sm:py-16 relative">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <h2 className="text-3xl sm:text-4xl font-bold font-[var(--font-title)] mb-16 text-center relative inline-block left-1/2 -translate-x-1/2 lightning-text after:content-[''] after:absolute after:-bottom-3 after:left-0 after:w-full after:h-[2px] after:bg-[linear-gradient(90deg,transparent,var(--color-electric),var(--color-purple-accent),transparent)] after:shadow-[0_0_8px_var(--color-electric)]">
          {t("experience", "title")}
        </h2>

        <div className="flex flex-col gap-10 relative">
          {workExperienceList.map((exp, idx) => (
            <div key={idx} className="glass-card flex flex-col gap-7 relative">
              <div className="flex justify-between items-start flex-wrap gap-4 border-b border-electric/10 pb-5">
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-2xl font-bold font-[var(--font-title)] text-white flex items-center gap-2.5">
                    {t("company", "translation")}: {exp.company}
                  </h3>
                  {exp.position && (
                    <div className="text-base text-electric font-semibold flex items-center gap-2">
                      <span>{t("position", "translation")}: {exp.position}</span>
                    </div>
                  )}
                </div>
                {exp.duration && (
                  <span className="text-xs text-purple-accent font-semibold bg-purple-accent/10 px-3.5 py-1.5 rounded-full border border-purple-accent/30 shadow-[0_0_10px_rgba(157,78,223,0.15)] whitespace-nowrap">
                    {exp.duration}
                  </span>
                )}
              </div>

              {exp.projects && exp.projects.length > 0 && (
                <div className="flex flex-col gap-7">
                  {exp.projects.map((proj, pIdx) => {
                    const techList = parseBadgeList(proj.technologies);
                    const libList = parseBadgeList(proj.libraries);

                    return (
                      <div key={pIdx} className="bg-electric/[0.02] border border-electric/10 rounded-xl p-6 transition-all duration-300 hover:bg-electric/[0.04] hover:border-electric/25 hover:shadow-xl group">
                        {proj.name && (
                          <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2 font-[var(--font-title)]">
                            <span className="text-electric">{t("project", "translation")}: </span> {proj.name}
                          </h4>
                        )}

                        {proj.responsibilities && proj.responsibilities.length > 0 && (
                          <ul className="list-none flex flex-col gap-3 mb-5">
                            {proj.responsibilities.map((resp, rIdx) => (
                              <li key={rIdx} className="text-secondary text-sm leading-relaxed relative pl-6 before:content-['-'] before:absolute before:left-0 before:top-0 before:text-xs before:text-electric before:[text-shadow:0_0_5px_var(--color-electric)]">
                                {resp}
                              </li>
                            ))}
                          </ul>
                        )}

                        {(techList.length > 0 || libList.length > 0) && (
                          <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-dashed border-white/10">
                            {techList.length > 0 && (
                              <div className="flex items-center flex-wrap gap-2">
                                <span className="text-xs font-semibold text-electric mr-1">{t("experience", "technologies")}</span>
                                {techList.map((tech, tIdx) => (
                                  <span key={tIdx} className="text-xs text-secondary bg-white/[0.03] px-2.5 py-1 rounded-full border border-white/5 transition-all group-hover:border-electric/20 group-hover:text-primary">
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            )}

                            {libList.length > 0 && (
                              <div className="flex items-center flex-wrap gap-2">
                                <span className="text-xs font-semibold text-electric mr-1">{t("experience", "libraries")}</span>
                                {libList.map((lib, lIdx) => (
                                  <span key={lIdx} className="text-xs text-purple-light bg-purple-accent/10 px-2.5 py-1 rounded-full border border-purple-accent/25 transition-all group-hover:border-purple-accent/50 group-hover:shadow-[0_0_8px_rgba(157,78,223,0.3)]">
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
