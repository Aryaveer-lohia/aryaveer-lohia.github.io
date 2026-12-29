import React from 'react';
import { ArrowUpRight, FileText, GraduationCap, Mail, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About({ onOpenResume }) {
  const { name, location, bio, education, socials, statusSub } = personalInfo;
  return (
    <section id="about" className="section-wrapper about-section in-view" aria-label={`About ${name}`}>
      <div className="section-header">
        <div className="section-num-tag">02 // PROFILE</div>
        <h2 className="section-title">ABOUT ME</h2>
        <p className="section-lead">I’m a computer science student at UPES Dehradun specialising in cybersecurity. I expect to graduate in 2029.</p>
      </div>

      <div className="about-grid">
        <div className="about-visual-col">
          <div className="portrait-frame">
            <img src="./assets/aryaveer.png" alt={name} className="portrait-img" loading="lazy" />
            <div className="portrait-badge">
              <span className="portrait-badge-dot" />
              <span>{personalInfo.status}</span>
            </div>
          </div>
          <div className="about-quick-specs">
            <div className="spec-item">
              <MapPin size={16} className="spec-icon" aria-hidden="true" />
              <span>{location}</span>
            </div>
            <a className="spec-item" href={`mailto:${socials.email}`}>
              <Mail size={16} className="spec-icon" aria-hidden="true" />
              <span>{socials.email}</span>
            </a>
            <div className="cv-links">
              <a href={socials.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="about-content-col bio-card">
          <h3 className="bio-greeting">{name}</h3>
          <div className="bio-focus">{statusSub}</div>
          {bio.map(paragraph => <p key={paragraph} className="bio-paragraph">{paragraph}</p>)}
          <div className="academic-highlight-box">
            <h4 className="highlight-title">EDUCATION</h4>
            <ul className="academic-list">
              {education.map(edu => (
                <li key={edu.institution} className="academic-item">
                  <GraduationCap size={18} className="academic-check" aria-hidden="true" />
                  <div>
                    <strong>{edu.institution}</strong> · {edu.period}
                    <p>{edu.degree}</p>
                    {edu.description && <p className="academic-sub">{edu.description}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <button type="button" className="btn-download-resume" onClick={onOpenResume}>
            <FileText size={18} aria-hidden="true" /> VIEW CV
          </button>
        </div>
      </div>
    </section>
  );
}
