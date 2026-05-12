import React from 'react';
import { technicalSkills, domainSkills, pillGroups } from '../data/portfolio';
import { useSkillAnimation, useFadeUp } from '../hooks/useAnimation';
import './Skills.css';

export default function Skills() {
  const techRef = useSkillAnimation();
  const domainRef = useSkillAnimation();
  const pillsRef = useFadeUp();

  return (
    <section id="skills" className="section skills-section">
      <div className="section-label">004 — Skills</div>
      <h2 className="section-title">What I Bring</h2>
      <div className="section-divider" />

      <div className="sk-top">
        <SkillGroup title="Programming & Web" skills={technicalSkills} ref={techRef} />
        <SkillGroup title="Data & Domain" skills={domainSkills} ref={domainRef} />
      </div>

      <div className="pills-grid fade-up" ref={pillsRef}>
        {pillGroups.map((group, i) => (
          <div key={i} className="pill-group">
            <div className="pg-title">{group.title}</div>
            <div className="pills">
              {group.pills.map(p => (
                <span key={p} className="skill-pill">{p}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const SkillGroup = React.forwardRef(({ title, skills }, ref) => (
  <div ref={ref}>
    <div className="sgt">{title}</div>
    {skills.map(skill => (
      <div key={skill.name} className="sk-row">
        <div className="sk-hd">
          <span className="sk-name">{skill.name}</span>
          <span className="sk-pct">{skill.pct}%</span>
        </div>
        <div className="sk-track">
          <div className="skill-fill" data-w={skill.pct / 100} />
        </div>
      </div>
    ))}
  </div>
));
