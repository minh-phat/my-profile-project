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
    <section id="contact" style={{ paddingBottom: "8rem" }}>
      <div className="container">
        <h2 className="section-title lightning-text">{t("contact", "title")}</h2>
        
        <div className="contact-grid">
          {/* Contact details and Socials */}
          <div className="glass-card contact-details-card">
            <h3 className="contact-card-title">{t("contact", "infoTitle")}</h3>
            <p className="contact-intro">
              {t("contact", "intro")}
            </p>
            
            <div className="contact-info-list">
              <a href={`mailto:${profile.email}`} className="contact-info-item">
                <span className="contact-icon">✉</span>
                <span className="contact-text">{profile.email}</span>
              </a>
              <a href={`tel:${profile.phone}`} className="contact-info-item">
                <span className="contact-icon">📞</span>
                <span className="contact-text">{profile.phone}</span>
              </a>
              <div className="contact-info-item">
                <span className="contact-icon">📍</span>
                <span className="contact-text">{profile.location}</span>
              </div>
            </div>

            <div className="social-links-container">
              <a 
                href={profile.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-link-btn"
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
                className="social-link-btn"
                aria-label="LinkedIn Profile"
              >
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card contact-form-card">
            <h3 className="contact-card-title">{t("contact", "messageTitle")}</h3>
            
            {submitted ? (
              <div className="form-success-message">
                <span className="success-icon">⚡</span>
                <h4>{t("contact", "successTitle")}</h4>
                <p>{t("contact", "successDesc")}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">{t("contact", "fullName")}</label>
                  <input 
                    type="text" 
                    id="name" 
                    required 
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="form-input" 
                    placeholder={t("contact", "placeholderName")}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email" className="form-label">{t("contact", "contactEmail")}</label>
                  <input 
                    type="email" 
                    id="email" 
                    required 
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="form-input" 
                    placeholder={t("contact", "placeholderEmail")}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message" className="form-label">{t("contact", "messageContent")}</label>
                  <textarea 
                    id="message" 
                    rows={4} 
                    required 
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="form-input" 
                    placeholder={t("contact", "placeholderMsg")}
                  />
                </div>
                
                <button type="submit" className="btn-electric w-full">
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
