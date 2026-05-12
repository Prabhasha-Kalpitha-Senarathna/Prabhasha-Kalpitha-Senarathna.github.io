import React from 'react';
import { personalInfo } from '../data/portfolio';
import { useFadeUp } from '../hooks/useAnimation';
import './About.css';

export default function About() {
  const textRef = useFadeUp();
  const factsRef = useFadeUp();

  return (
    <section id="about" className="section about-section">
      <div className="section-label">001 — About</div>
      <h2 className="section-title">Who I Am</h2>
      <div className="section-divider" />

      <div className="about-grid">
        <div className="about-text fade-up" ref={textRef}>
          {personalInfo.about.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="about-quick fade-up d1" ref={factsRef}>
          {personalInfo.quickFacts.map((fact, i) => (
            <div key={i} className="aq-item">
              <span className="aq-icon">{fact.icon}</span>
              <div>
                <strong>{fact.title}</strong>
                {fact.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
