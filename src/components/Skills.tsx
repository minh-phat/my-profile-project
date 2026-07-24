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
    <section id="skills" className="py-10 sm:py-16 relative">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <h2 className="text-3xl sm:text-4xl font-bold font-[var(--font-title)] mb-16 text-center relative inline-block left-1/2 -translate-x-1/2 lightning-text-purple after:content-[''] after:absolute after:-bottom-3 after:left-0 after:w-full after:h-[2px] after:bg-[linear-gradient(90deg,transparent,var(--color-electric),var(--color-purple-accent),transparent)] after:shadow-[0_0_8px_var(--color-electric)]">
          {t("skills", "title")}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {Object.entries(categories).map(([key, label]) => (
            <div key={key} className="glass-card h-full">
              <h3 className="text-xl font-bold font-[var(--font-title)] mb-7 flex items-center gap-2 border-b border-white/10 pb-2.5 text-white">
                {label}
              </h3>
              <div className="flex flex-col gap-5">
                {getSkillsByCategory(key).map((skill, idx) => (
                  <div key={idx} className="flex flex-col gap-2">
                    <div className="flex justify-between font-medium text-sm">
                      <span className="text-primary">{skill.name}</span>
                    </div>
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