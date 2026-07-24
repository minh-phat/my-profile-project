"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { profile, t } = useLanguage();

  return (
    <section id="about" className="py-10 sm:py-16 relative">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <h2 className="text-3xl sm:text-4xl font-bold font-[var(--font-title)] mb-16 text-center relative inline-block left-1/2 -translate-x-1/2 lightning-text after:content-[''] after:absolute after:-bottom-3 after:left-0 after:w-full after:h-[2px] after:bg-[linear-gradient(90deg,transparent,var(--color-electric),var(--color-purple-accent),transparent)] after:shadow-[0_0_8px_var(--color-electric)]">
          {t("education", "translation")}
        </h2>

        <div className="grid grid-cols-1 gap-12 items-stretch">
          {/* Education timeline card */}
          <div className="glass-card">
            <h3 className="text-2xl font-bold font-[var(--font-title)] mb-6 text-white border-b border-white/10 pb-3 flex items-center gap-2.5">
              🎓 {t("about", "education")}
            </h3>

            {profile.education.map((edu, idx) => (
              <div key={idx} className="mb-8 last:mb-0 relative pl-7 border-l-2 border-purple-accent/20">
                <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                  <div className="absolute -left-[5.5px] top-[6px] w-[9px] h-[9px] rounded-full bg-electric shadow-[0_0_10px_var(--color-electric)] border border-white" />
                  <h4 className="text-lg font-bold text-primary">{edu.school}</h4>
                  <span className="text-xs text-purple-accent font-semibold bg-purple-accent/10 px-2.5 py-0.5 rounded border border-purple-accent/20 whitespace-nowrap">
                    {edu.duration}
                  </span>
                </div>
                <div>
                  <p className="text-electric font-medium text-sm mb-2">{edu.major}</p>
                  <p className="text-secondary text-sm leading-relaxed">{edu.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
