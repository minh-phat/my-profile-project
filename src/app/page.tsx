"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Education from "@/components/Education";
import WorkExperience from "@/components/WorkExperience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { profile, t } = useLanguage();
  console.log("fffff")

  return (
    <>
      {/* Floating navigation bar */}
      <Navbar />

      {/* Main content grid */}
      <main>
        {/* Hero Landing Section */}
        <Hero />

        {/* About Me & Education */}
        <Education />

        {/* Work Experience */}
        <WorkExperience />

        {/* Technical Skills Showcase */}
        <Skills />

        {/* Project Showcase */}
        <Projects />

        {/* Call to Action and Form */}
        <Contact />
      </main>

      {/* Footer copyright */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {profile.name}. {t("footer", "text")}{" "}
          <span>Next.js</span> & <span>HTML Canvas ⚡</span>.
        </p>
      </footer>
    </>
  );
}
