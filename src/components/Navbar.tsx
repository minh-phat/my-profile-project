"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLanguageToggle = () => {
    setLocale(locale === "vi" ? "en" : "vi");
  };

  return (
    <nav className="navbar" style={{
      boxShadow: scrolled ? "0 4px 20px rgba(0, 0, 0, 0.4), 0 0 10px rgba(0, 240, 255, 0.1)" : "none",
      borderBottomColor: scrolled ? "rgba(0, 240, 255, 0.15)" : "rgba(0, 240, 255, 0.05)"
    }}>
      <div className="nav-container">
        <a href="#hero" className="nav-logo">
          <Image
            src="/logo.png"
            alt="Minh Phát"
            width={110}
            height={60}
            priority
            style={{ objectFit: "contain", height: "auto" }}
          />
        </a>

        {/* Desktop Menu */}
        <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }}>
          <ul className="nav-links">
            <li><a href="#hero">{t("nav", "home")}</a></li>
            <li><a href="#about">{t("nav", "about")}</a></li>
            <li><a href="#experience">{t("nav", "experience")}</a></li>
            <li><a href="#skills">{t("nav", "skills")}</a></li>
            <li><a href="#projects">{t("nav", "projects")}</a></li>
            <li><a href="#contact">{t("nav", "contact")}</a></li>
          </ul>

          {/* Premium Language Switcher */}
          <button
            className="electric-lang-toggle"
            onClick={handleLanguageToggle}
            aria-label="Toggle language"
          >
            <span className={`lang-label ${locale === "vi" ? "active" : ""}`}>VI</span>
            <span className="lang-switch-track">
              <span className={`lang-switch-thumb ${locale}`} />
            </span>
            <span className={`lang-label ${locale === "en" ? "active" : ""}`}>EN</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div style={{
          background: "rgba(2, 2, 8, 0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border-glass-hover)",
          position: "absolute",
          top: "80px",
          left: 0,
          width: "100%",
          padding: "2rem",
          zIndex: 99
        }}>
          <ul style={{
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            alignItems: "center"
          }}>
            <li><a href="#hero" onClick={toggleMenu} style={{ color: "var(--text-primary)", textDecoration: "none", fontFamily: "var(--font-title)", fontSize: "1.2rem" }}>{t("nav", "home")}</a></li>
            <li><a href="#about" onClick={toggleMenu} style={{ color: "var(--text-primary)", textDecoration: "none", fontFamily: "var(--font-title)", fontSize: "1.2rem" }}>{t("nav", "about")}</a></li>
            <li><a href="#experience" onClick={toggleMenu} style={{ color: "var(--text-primary)", textDecoration: "none", fontFamily: "var(--font-title)", fontSize: "1.2rem" }}>{t("nav", "experience")}</a></li>
            <li><a href="#skills" onClick={toggleMenu} style={{ color: "var(--text-primary)", textDecoration: "none", fontFamily: "var(--font-title)", fontSize: "1.2rem" }}>{t("nav", "skills")}</a></li>
            <li><a href="#projects" onClick={toggleMenu} style={{ color: "var(--text-primary)", textDecoration: "none", fontFamily: "var(--font-title)", fontSize: "1.2rem" }}>{t("nav", "projects")}</a></li>
            <li><a href="#contact" onClick={toggleMenu} style={{ color: "var(--text-primary)", textDecoration: "none", fontFamily: "var(--font-title)", fontSize: "1.2rem" }}>{t("nav", "contact")}</a></li>

            {/* Mobile language switch option */}
            <li style={{ marginTop: "1rem" }}>
              <button
                className="electric-lang-toggle"
                onClick={() => {
                  handleLanguageToggle();
                  toggleMenu();
                }}
                aria-label="Toggle language"
              >
                <span className={`lang-label ${locale === "vi" ? "active" : ""}`}>VI</span>
                <span className="lang-switch-track">
                  <span className={`lang-switch-thumb ${locale}`} />
                </span>
                <span className={`lang-label ${locale === "en" ? "active" : ""}`}>EN</span>
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
