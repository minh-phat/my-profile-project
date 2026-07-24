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
    <nav
      className={`fixed top-0 left-0 w-full bg-dark-bg/80 backdrop-blur-md border-b z-[100] transition-all duration-300 ${scrolled
        ? "shadow-[0_4px_20px_rgba(0,0,0,0.4),0_0_10px_rgba(0,240,255,0.1)] border-electric/20"
        : "border-electric/10"
        }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-20 flex justify-between items-center">
        <a href="#hero" className="text-xl font-[var(--font-title)] text-white no-underline flex items-center gap-2 font-bold">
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
        <div className="hidden md:flex items-center gap-10">
          <ul className="flex gap-8 list-none">
            {["home", "about", "experience", "skills", "projects", "contact"].map((navItem) => (
              <li key={navItem}>
                <a
                  href={`#${navItem}`}
                  className="text-secondary no-underline font-[var(--font-title)] font-medium text-sm transition-all duration-300 relative py-2 hover:text-electric hover:[text-shadow:0_0_5px_var(--color-electric)] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-electric after:shadow-[0_0_5px_var(--color-electric)] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {t("nav", navItem)}
                </a>
              </li>
            ))}
          </ul>

          {/* Premium Language Switcher */}
          <button
            className="flex items-center gap-2.5 bg-dark-bg/60 border border-electric/15 px-3 py-1.5 rounded-full cursor-pointer transition-all duration-300 backdrop-blur-sm outline-none hover:border-electric/40 hover:shadow-[0_0_10px_rgba(0,240,255,0.25)] hover:bg-[#0c0c20]/80"
            onClick={handleLanguageToggle}
            aria-label="Toggle language"
          >
            <span className={`font-[var(--font-title)] text-xs font-bold transition-all duration-300 ${locale === "vi" ? "text-electric [text-shadow:0_0_8px_var(--color-electric)]" : "text-dim"}`}>
              VI
            </span>
            <span className="w-8 h-4 bg-white/10 rounded-full relative border border-white/10 transition-all duration-300">
              <span
                className={`absolute top-0.5 left-0.5 w-2.5 h-2.5 rounded-full transition-all duration-300 ${locale === "en" ? "translate-x-[16px] bg-electric shadow-[0_0_5px_var(--color-electric)]" : "bg-purple-accent shadow-[0_0_5px_var(--color-purple-accent)]"
                  }`}
              />
            </span>
            <span className={`font-[var(--font-title)] text-xs font-bold transition-all duration-300 ${locale === "en" ? "text-electric [text-shadow:0_0_8px_var(--color-electric)]" : "text-dim"}`}>
              EN
            </span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden bg-transparent border-none text-primary text-2xl cursor-pointer" onClick={toggleMenu} aria-label="Toggle menu">
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full p-8 z-[99] bg-dark-bg/95 backdrop-blur-xl border-b border-electric/30 md:hidden">
          <ul className="list-none flex flex-col gap-6 items-center">
            {["home", "about", "experience", "skills", "projects", "contact"].map((navItem) => (
              <li key={navItem}>
                <a
                  href={`#${navItem}`}
                  onClick={toggleMenu}
                  className="text-primary no-underline font-[var(--font-title)] text-lg hover:text-electric transition-colors"
                >
                  {t("nav", navItem)}
                </a>
              </li>
            ))}

            {/* Mobile language switch option */}
            <li className="mt-4">
              <button
                className="flex items-center gap-2.5 bg-dark-bg/60 border border-electric/15 px-3 py-1.5 rounded-full cursor-pointer transition-all duration-300 backdrop-blur-sm outline-none hover:border-electric/40 hover:shadow-[0_0_10px_rgba(0,240,255,0.25)] hover:bg-[#0c0c20]/80"
                onClick={() => {
                  handleLanguageToggle();
                  toggleMenu();
                }}
                aria-label="Toggle language"
              >
                <span className={`font-[var(--font-title)] text-xs font-bold transition-all duration-300 ${locale === "vi" ? "text-electric [text-shadow:0_0_8px_var(--color-electric)]" : "text-dim"}`}>
                  VI
                </span>
                <span className="w-8 h-4 bg-white/10 rounded-full relative border border-white/10 transition-all duration-300">
                  <span
                    className={`absolute top-0.5 left-0.5 w-2.5 h-2.5 rounded-full transition-all duration-300 ${locale === "en" ? "translate-x-[16px] bg-electric shadow-[0_0_5px_var(--color-electric)]" : "bg-purple-accent shadow-[0_0_5px_var(--color-purple-accent)]"
                      }`}
                  />
                </span>
                <span className={`font-[var(--font-title)] text-xs font-bold transition-all duration-300 ${locale === "en" ? "text-electric [text-shadow:0_0_8px_var(--color-electric)]" : "text-dim"}`}>
                  EN
                </span>
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
