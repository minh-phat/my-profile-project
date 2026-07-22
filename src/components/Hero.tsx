"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useParams } from "next/navigation";
import { isRole } from "@/util/role";
import { Role } from "@/config/profile";

export default function Hero() {
  const { profile, t } = useLanguage();
  const params = useParams();

  const currentRole = params.role as Role;




  const title = (): string | undefined => {
    const jobPosition = profile.jobPosition?.find((item) => item.role === currentRole);
    return jobPosition?.title;
  }
  const bio = (): string | undefined => {
    const bio = profile.bio?.find((item) => item.role === currentRole);
    return bio?.bio;
  }
  console.log("bio", bio())

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-welcome">{t("hero", "welcome")}</p>
          <h1 className="hero-name lightning-text">{profile.name}</h1>
          <h2 className="hero-title lightning-text-purple">{title()}</h2>
          <p className="hero-bio">{bio()}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-electric">
              {t("hero", "viewProjects")}
              <span style={{ fontSize: "1.1rem" }}>➔</span>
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
