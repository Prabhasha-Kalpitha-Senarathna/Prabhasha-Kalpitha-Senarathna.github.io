import React, { useEffect, useRef } from 'react';
import { personalInfo } from '../data/portfolio';
import './Hero.css';

export default function Hero() {
  const leftRef = useRef(null);

  useEffect(() => {
    const el = leftRef.current;
    if (!el) return;
    setTimeout(() => el.classList.add('visible'), 100);
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="hero-glow" />
      <div className="hero-grid-bg" />

      <div className="hero-left fade-up" ref={leftRef}>
        <div className="hero-tag">AIS &amp; Software Engineering · Sri Lanka</div>
        <h1 className="hero-name">
          Prabhasha<br />
          Kalpitha<br />
          <span className="hero-name-accent">Senarathna.</span>
        </h1>
        <div className="hero-roles">
          {personalInfo.roles.map(r => (
            <span key={r} className="role-badge">{r}</span>
          ))}
        </div>
        <p className="hero-sub">{personalInfo.heroSub}</p>
        <div className="hero-ctas">
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact" className="btn-outline">Get In Touch</a>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-photo-wrap" style={{ animationDelay: '0.15s' }}>
          <img
            className="hero-photo"
            src="/profile.png"
            alt="Prabhasha Kalpitha Senarathna profile"
          />
        </div>
        <div className="icard accent-yellow" style={{ animationDelay: '0.3s' }}>
          <div className="ic-label">Primary Degree</div>
          <div className="ic-val">BBM (Hons) in AIS</div>
          <div className="ic-sub">University of Kelaniya · 2024–Present</div>
        </div>
        <div className="icard accent-teal" style={{ animationDelay: '0.5s' }}>
          <div className="ic-label">Second Degree</div>
          <div className="ic-val">BSc (Hons) Software Eng.</div>
          <div className="ic-sub">Java Institute · 2024–Present</div>
        </div>
        <div className="icard" style={{ animationDelay: '0.7s' }}>
          <div className="ic-label">Tagline</div>
          <div className="ic-val ic-tagline">"Bridging Business<br />and Technology."</div>
        </div>
      </div>
    </section>
  );
}
