"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useParams } from "next/navigation";
import { Role } from "@/config/profile";

export default function Hero() {
  const { profile, t } = useLanguage();
  const params = useParams();

  const currentRole = params.role as Role;

  const [isExpanded, setIsExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const bioRef = useRef<HTMLParagraphElement>(null);

  const title = (): string | undefined => {
    const jobPosition = profile.jobPosition?.find((item) => item.role === currentRole);
    return jobPosition?.title;
  };
  const bio = (): string | undefined => {
    const bio = profile.bio?.find((item) => item.role === currentRole);
    return bio?.bio;
  };

  const bioText = bio();

  useEffect(() => {
    const checkOverflow = () => {
      if (bioRef.current) {
        if (!isExpanded) {
          setIsOverflowing(bioRef.current.scrollHeight > bioRef.current.clientHeight + 1);
        }
      }
    };

    checkOverflow();
    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, [bioText, isExpanded]);

  return (
    <section id="hero" className="min-h-[95vh] flex items-center justify-center pt-24 pb-12 overflow-hidden relative">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-12 items-center text-center lg:text-left">
        <div className="flex flex-col justify-center items-center lg:items-start">
          <p className="text-lg font-semibold text-electric tracking-widest mb-3">
            {t("hero", "welcome")}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-[var(--font-title)] leading-tight mb-3 lightning-text">
            {profile.name}
          </h1>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium font-[var(--font-title)] mb-6 lightning-text-purple">
            {title()}
          </h2>

          <div className="mb-8 md:mb-12">
            <p
              ref={bioRef}
              className={`text-base sm:text-lg text-secondary max-w-[620px] leading-relaxed mb-2 transition-all duration-300 ${
                !isExpanded ? "line-clamp-4 md:line-clamp-none" : "line-clamp-none"
              }`}
            >
              {bioText}
            </p>
            {(isOverflowing || isExpanded) && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:text-purple-accent transition-colors cursor-pointer bg-transparent border-none p-0 md:hidden"
                type="button"
              >
                <span>{isExpanded ? t("hero", "showLess") : t("hero", "readMore")}</span>
                <span className={`transition-transform duration-200 text-xs ${isExpanded ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </button>
            )}
          </div>

          <div className="flex gap-6 flex-wrap justify-center lg:justify-start">
            <a href="#projects" className="btn-electric">
              {t("hero", "viewProjects")}
              <span className="text-lg">➔</span>
            </a>
            <a href="#contact" className="btn-electric btn-secondary">
              {t("hero", "contactNow")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
