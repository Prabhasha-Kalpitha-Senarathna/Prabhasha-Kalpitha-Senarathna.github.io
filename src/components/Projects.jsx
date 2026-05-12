import React from 'react';
import { projects } from '../data/portfolio';
import { useFadeUp } from '../hooks/useAnimation';
import './Projects.css';

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-label">003 — Projects</div>
      <h2 className="section-title">My Work</h2>
      <div className="section-divider" />

      <div className="proj-grid">
        {projects.map((p, i) => (
          <ProjectCard key={i} project={p} delay={i % 3} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, delay }) {
  const ref = useFadeUp();
  return (
    <div className={`proj-card fade-up d${delay}`} ref={ref}>
      <div className="pnum">/ {project.number}</div>
      <div className="ptitle">{project.title}</div>
      <p className="pdesc">{project.desc}</p>
      <ul className="pfeat">
        {project.features.map(f => <li key={f}>{f}</li>)}
      </ul>
      <div className="ptags">
        {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
      </div>
    </div>
  );
}
