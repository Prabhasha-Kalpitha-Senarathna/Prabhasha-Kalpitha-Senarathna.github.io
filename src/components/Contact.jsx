import React from 'react';
import { personalInfo } from '../data/portfolio';
import { useFadeUp } from '../hooks/useAnimation';
import './Contact.css';

const contactLinks = [
  { icon: '✉', label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: '📞', label: 'Phone', value: personalInfo.phone, href: `tel:+94778083736` },
  { icon: '⌥', label: 'GitHub', value: 'Prabhasha-Kalpitha-Senarathna', href: personalInfo.github, external: true },
  { icon: 'in', label: 'LinkedIn', value: 'View Profile', href: personalInfo.linkedin, external: true },
];

export default function Contact() {
  const titleRef = useFadeUp();
  const subRef = useFadeUp();
  const cardsRef = useFadeUp();

  return (
    <section id="contact" className="section contact-section">
      <div className="section-label fade-up" ref={useFadeUp()}>007 — Contact</div>
      <div className="ct-big fade-up" ref={titleRef}>
        Let's <span>Build</span><br />Something.
      </div>
      <p className="ct-sub fade-up" ref={subRef}>
        Open to internships, freelance work, and collaborations in data analytics, software engineering, and business technology.
      </p>

      <div className="ct-cards fade-up" ref={cardsRef}>
        {contactLinks.map(link => (
          <a
            key={link.label}
            href={link.href}
            className="ct-card"
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noreferrer' : undefined}
          >
            <span className="cc-icon">{link.icon}</span>
            <div>
              <span className="cc-label">{link.label}</span>
              <span className="cc-val">{link.value}</span>
            </div>
          </a>
        ))}
      </div>

      <a href={`mailto:${personalInfo.email}`} className="btn-primary">Say Hello →</a>

      <footer className="site-footer">
        <p>© 2026 Prabhasha Kalpitha Senarathna</p>
        <p>AIS &amp; Software Engineering · Sri Lanka 🇱🇰</p>
      </footer>
    </section>
  );
}
