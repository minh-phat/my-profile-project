"use client";

import { useLanguage } from "@/context/LanguageContext";


export default function Footer() {
    const { profile } = useLanguage();

    return (
        <>
            {/* Footer copyright */}
            <footer className="text-center py-12 border-t border-white/5 bg-[#010105]/60 backdrop-blur-md text-[#64748b] text-sm font-[var(--font-title)] relative z-10">
                <p>
                    © {new Date().getFullYear()} {profile.name}.
                </p>
            </footer>
        </>
    )
}