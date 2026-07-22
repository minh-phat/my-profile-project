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
import { useParams } from "next/navigation";
import { ROLE } from "@/config/profile";
import { isRole } from "@/util/role";
import { Role } from "@/config/profile";

export default function Home() {
    const { profile, t } = useLanguage();

    const params = useParams();
    const currentRole = params.role as Role;

    //only retun navbar if role is valid
    if (!isRole(currentRole)) {
        return <></>
    }

    return (
        <>
            {/* Floating navigation bar */}
            <Navbar />

            {/* Main content grid */}
            <main>
                {/* Hero Landing Section */}
                <Hero />

                {/* Project Showcase */}
                <Projects />

                {/* Work Experience */}
                <WorkExperience />

                {/* Technical Skills Showcase */}
                <Skills />

                {/* About Me & Education */}
                <Education />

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
