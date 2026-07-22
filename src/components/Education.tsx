"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { profile, t } = useLanguage();

  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title lightning-text">{t("about", "title")}</h2>

        <div className="about-grid">
          {/* Bio Summary card
          <div className="glass-card about-card-bio">
            <h3 className="about-card-title">{t("about", "bioSummary")}</h3>
            <p className="about-text">
              {t("about", "bioText1")}
            </p>
            <p className="about-text" style={{ marginTop: "1rem" }}>
              {t("about", "bioText2")}
            </p>
            <div className="about-details-list">
              <div className="about-detail-item">
                <span className="detail-label">{t("about", "location")}:</span>
                <span className="detail-val">{profile.location}</span>
              </div>
              <div className="about-detail-item">
                <span className="detail-label">{t("about", "email")}:</span>
                <span className="detail-val">{profile.email}</span>
              </div>
              <div className="about-detail-item">
                <span className="detail-label">{t("about", "phone")}:</span>
                <span className="detail-val">{profile.phone}</span>
              </div>
            </div>
          </div> */}

          {/* Education timeline card */}
          <div className="glass-card about-card-edu">
            <h3 className="about-card-title">🎓 {t("about", "education")}</h3>

            {profile.education.map((edu, idx) => (
              <div key={idx} className="edu-item">
                <div className="edu-header">
                  <div className="edu-dot"></div>
                  <h4 className="edu-school">{edu.school}</h4>
                  <span className="edu-duration">{edu.duration}</span>
                </div>
                <div className="edu-body">
                  <p className="edu-major">{edu.major}</p>
                  <p className="edu-desc">{edu.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
