import React from 'react';
import { experience } from '../data/portfolio';
import { useFadeUp } from '../hooks/useAnimation';
import './Experience.css';

export default function Experience() {
  return (
    <section id="extra" className="section exp-section">
      <div className="section-label">005 — Experience &amp; Certifications</div>
      <h2 className="section-title">Beyond the Classroom</h2>
      <div className="section-divider" />

      <div className="extra-grid">
        {experience.map((item, i) => (
          <ExtraCard key={i} item={item} delay={i} />
        ))}
      </div>
    </section>
  );
}

function ExtraCard({ item, delay }) {
  const ref = useFadeUp();
  return (
    <div className={`extra-card fade-up d${delay}`} ref={ref}>
      <div className="ec-title">{item.title}</div>
      <div className="ec-sub">{item.sub}</div>
      <ul className="ec-list">
        {item.items.map(li => <li key={li}>{li}</li>)}
      </ul>
    </div>
  );
}
