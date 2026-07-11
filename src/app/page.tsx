import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      {/* Floating navigation bar */}
      <Navbar />

      {/* Main content grid */}
      <main>
        {/* Hero Landing Section */}
        <Hero />

        {/* About Me & Education */}
        <About />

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
          © {new Date().getFullYear()} Nguyễn Lê Minh Phát. Phát triển bằng{" "}
          <span>Next.js</span> & <span>HTML Canvas ⚡</span>.
        </p>
      </footer>
    </>
  );
}
