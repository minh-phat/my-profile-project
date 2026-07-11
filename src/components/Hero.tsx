"use client";

import React from "react";
import { profileData } from "@/config/profile";

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-welcome">⚡ XIN CHÀO, TÔI LÀ</p>
          <h1 className="hero-name lightning-text">{profileData.name}</h1>
          <h2 className="hero-title lightning-text-purple">{profileData.title}</h2>
          <p className="hero-bio">{profileData.bio}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-electric">
              Xem Dự Án
              <span style={{ fontSize: "1.1rem" }}>➔</span>
            </a>
            <a href="#contact" className="btn-electric btn-secondary">
              Liên Hệ Ngay
              <span style={{ fontSize: "1.1rem" }}>✉</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
