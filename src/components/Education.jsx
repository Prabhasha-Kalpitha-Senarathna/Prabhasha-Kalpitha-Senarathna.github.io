import React from 'react';
import { education } from '../data/portfolio';
import { useFadeUp } from '../hooks/useAnimation';
import './Education.css';

export default function Education() {
  const achRef = useFadeUp();

  return (
    <section id="education" className="section edu-section">
      <div className="section-label">002 — Education</div>
      <h2 className="section-title">Academic Path</h2>
      <div className="section-divider" />

      <div className="edu-grid">
        {education.map((edu, i) => (
          <EduCard key={i} edu={edu} delay={i} />
        ))}
      </div>

      <div className="ach-box fade-up d2" ref={achRef}>
        <div className="ach-label">Achievement</div>
        <div className="ach-val">3A Passes — G.C.E Advanced Level</div>
        <div className="ach-sub">Sri Lanka National Examination</div>
      </div>
    </section>
  );
}

function EduCard({ edu, delay }) {
  const ref = useFadeUp();
  return (
    <div className={`edu-card ${edu.accent === 'teal' ? 'teal' : ''} fade-up d${delay}`} ref={ref}>
      <div className="edu-inst">{edu.institution}</div>
      <div className="edu-deg">{edu.degree}</div>
      <div className="edu-yr">{edu.period}</div>
      <div className="edu-tags">
        {edu.areas.map(a => <span key={a} className="etag">{a}</span>)}
      </div>
    </div>
  );
}
