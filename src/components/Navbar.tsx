"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { profileData } from "@/config/profile";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
        <ul className="nav-links">
          <li><a href="#hero">Trang chủ</a></li>
          <li><a href="#about">Giới thiệu</a></li>
          <li><a href="#skills">Kỹ năng</a></li>
          <li><a href="#projects">Dự án</a></li>
          <li><a href="#contact">Liên hệ</a></li>
        </ul>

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
            <li><a href="#hero" onClick={toggleMenu} style={{ color: "var(--text-primary)", textDecoration: "none", fontFamily: "var(--font-title)", fontSize: "1.2rem" }}>Trang chủ</a></li>
            <li><a href="#about" onClick={toggleMenu} style={{ color: "var(--text-primary)", textDecoration: "none", fontFamily: "var(--font-title)", fontSize: "1.2rem" }}>Giới thiệu</a></li>
            <li><a href="#skills" onClick={toggleMenu} style={{ color: "var(--text-primary)", textDecoration: "none", fontFamily: "var(--font-title)", fontSize: "1.2rem" }}>Kỹ năng</a></li>
            <li><a href="#projects" onClick={toggleMenu} style={{ color: "var(--text-primary)", textDecoration: "none", fontFamily: "var(--font-title)", fontSize: "1.2rem" }}>Dự án</a></li>
            <li><a href="#contact" onClick={toggleMenu} style={{ color: "var(--text-primary)", textDecoration: "none", fontFamily: "var(--font-title)", fontSize: "1.2rem" }}>Liên hệ</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
