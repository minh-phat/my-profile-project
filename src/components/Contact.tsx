"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { profile, t } = useLanguage();
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      setSubmitted(true);
      setTimeout(() => {
        setFormState({ name: "", email: "", message: "" });
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section id="contact" className="py-10 sm:py-16 relative">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <h2 className="text-3xl sm:text-4xl font-bold font-[var(--font-title)] mb-16 text-center relative inline-block left-1/2 -translate-x-1/2 lightning-text after:content-[''] after:absolute after:-bottom-3 after:left-0 after:w-full after:h-[2px] after:bg-[linear-gradient(90deg,transparent,var(--color-electric),var(--color-purple-accent),transparent)] after:shadow-[0_0_8px_var(--color-electric)]">
          {t("contact", "title")}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 items-stretch">
          {/* Contact details and Socials */}
          <div className="glass-card">
            <h3 className="text-2xl font-bold font-[var(--font-title)] mb-6 text-white border-b border-white/10 pb-3 flex items-center gap-2.5">
              {t("contact", "infoTitle")}
            </h3>
            <p className="text-secondary mb-8 text-base leading-relaxed">
              {t("contact", "intro")}
            </p>

            <div className="flex flex-col gap-5 mb-12">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-4 text-secondary text-base p-2.5 rounded-lg transition-all duration-300 hover:text-electric hover:bg-electric/[0.04] no-underline">
                <span className="flex items-center justify-center w-10 h-10 rounded-full border border-electric/20 bg-electric/[0.03] text-electric shadow-[0_0_8px_rgba(0,240,255,0.1)] shrink-0 text-lg">✉</span>
                <span>{profile.email}</span>
              </a>
              <a href={`tel:${profile.phone}`} className="flex items-center gap-4 text-secondary text-base p-2.5 rounded-lg transition-all duration-300 hover:text-electric hover:bg-electric/[0.04] no-underline">
                <span className="flex items-center justify-center w-10 h-10 rounded-full border border-electric/20 bg-electric/[0.03] text-electric shadow-[0_0_8px_rgba(0,240,255,0.1)] shrink-0 text-lg">📞</span>
                <span>{profile.phone}</span>
              </a>
              <div className="flex items-center gap-4 text-secondary text-base p-2.5 rounded-lg transition-all duration-300">
                <span className="flex items-center justify-center w-10 h-10 rounded-full border border-electric/20 bg-electric/[0.03] text-electric shadow-[0_0_8px_rgba(0,240,255,0.1)] shrink-0 text-lg">📍</span>
                <span>{profile.location}</span>
              </div>
            </div>

            <div className="flex gap-5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-11 h-11 rounded-full border border-electric/15 text-secondary transition-all duration-300 bg-glass-bg hover:border-electric hover:text-white hover:shadow-[0_0_15px_var(--color-electric),0_0_30px_rgba(0,240,255,0.2)] hover:-translate-y-1 no-underline"
                aria-label="GitHub Profile"
              >
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-11 h-11 rounded-full border border-electric/15 text-secondary transition-all duration-300 bg-glass-bg hover:border-electric hover:text-white hover:shadow-[0_0_15px_var(--color-electric),0_0_30px_rgba(0,240,255,0.2)] hover:-translate-y-1 no-underline"
                aria-label="LinkedIn Profile"
              >
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card">
            <h3 className="text-2xl font-bold font-[var(--font-title)] mb-6 text-white border-b border-white/10 pb-3 flex items-center gap-2.5">
              {t("contact", "messageTitle")}
            </h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-16 px-4">
                <span className="text-5xl text-electric [text-shadow:0_0_15px_var(--color-electric)] mb-5 animate-pulse">⚡</span>
                <h4 className="text-xl font-bold font-[var(--font-title)] text-white mb-2">{t("contact", "successTitle")}</h4>
                <p className="text-secondary text-sm">{t("contact", "successDesc")}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-[var(--font-title)] text-xs font-semibold text-electric tracking-wider uppercase">
                    {t("contact", "fullName")}
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="bg-white/[0.02] border border-white/[0.06] rounded-lg px-4.5 py-3 text-primary font-[var(--font-body)] text-sm outline-none transition-all duration-300 focus:border-electric focus:shadow-[0_0_15px_rgba(0,240,255,0.15),inset_0_0_5px_rgba(0,240,255,0.05)] focus:bg-electric/[0.01]"
                    placeholder={t("contact", "placeholderName")}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-[var(--font-title)] text-xs font-semibold text-electric tracking-wider uppercase">
                    {t("contact", "contactEmail")}
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="bg-white/[0.02] border border-white/[0.06] rounded-lg px-4.5 py-3 text-primary font-[var(--font-body)] text-sm outline-none transition-all duration-300 focus:border-electric focus:shadow-[0_0_15px_rgba(0,240,255,0.15),inset_0_0_5px_rgba(0,240,255,0.05)] focus:bg-electric/[0.01]"
                    placeholder={t("contact", "placeholderEmail")}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-[var(--font-title)] text-xs font-semibold text-electric tracking-wider uppercase">
                    {t("contact", "messageContent")}
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="bg-white/[0.02] border border-white/[0.06] rounded-lg px-4.5 py-3 text-primary font-[var(--font-body)] text-sm outline-none transition-all duration-300 focus:border-electric focus:shadow-[0_0_15px_rgba(0,240,255,0.15),inset_0_0_5px_rgba(0,240,255,0.05)] focus:bg-electric/[0.01] resize-y"
                    placeholder={t("contact", "placeholderMsg")}
                  />
                </div>

                <button type="submit" className="btn-electric w-full mt-2">
                  {t("contact", "sendButton")}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
