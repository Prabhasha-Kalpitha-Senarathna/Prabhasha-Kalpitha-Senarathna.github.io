import React from 'react';
import { leadership } from '../data/portfolio';
import { useFadeUp } from '../hooks/useAnimation';
import './Leadership.css';

export default function Leadership() {
  return (
    <section id="leadership" className="section lead-section">
      <div className="section-label">006 — Leadership &amp; Activities</div>
      <h2 className="section-title">Community &amp; Roles</h2>
      <div className="section-divider" />

      <div className="lead-grid">
        {leadership.map((item, i) => (
          <LeadCard key={i} item={item} delay={i % 3} />
        ))}
      </div>
    </section>
  );
}

function LeadCard({ item, delay }) {
  const ref = useFadeUp();
  return (
    <div className={`lead-card fade-up d${delay}`} ref={ref}>
      <div className="lc-title">{item.title}</div>
      <div className="lc-org">{item.org}</div>
      <div className="lc-desc">{item.desc}</div>
    </div>
  );
}
