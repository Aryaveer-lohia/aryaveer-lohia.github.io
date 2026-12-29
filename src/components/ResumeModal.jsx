import React, { useEffect } from 'react';
import { X, Download, Mail, Code, GraduationCap, Briefcase, Award } from 'lucide-react';
import { personalInfo, skillsData, experienceData, certificationsData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="CV summary">
      <div className="modal-card resume-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-tag">CV SUMMARY</span>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body resume-modal-body" data-lenis-prevent>
          <div className="resume-header-block">
            <h2 className="resume-name">{personalInfo.name}</h2>
            <p className="resume-headline">{personalInfo.statusSub}</p>
          </div>

          <div className="resume-spec-grid">
            <div className="spec-card">
              <h3 className="spec-icon-row spec-title">
                <GraduationCap size={18} className="spec-icon-primary" /> EDUCATION
              </h3>
              <ul className="spec-points">
                {personalInfo.education.map(edu => (
                  <li key={edu.institution}>
                    <strong>{edu.institution}</strong> · {edu.degree} · {edu.period}
                  </li>
                ))}
              </ul>
            </div>
            <div className="spec-card">
              <h3 className="spec-icon-row spec-title">
                <Briefcase size={18} className="spec-icon-primary" /> EXPERIENCE
              </h3>
              <ul className="spec-points">
                {experienceData.map(job => (
                  <li key={job.company}>
                    <strong>{job.role}</strong> · {job.company} · {job.period}
                  </li>
                ))}
              </ul>
            </div>
            <div className="spec-card">
              <h3 className="spec-icon-row spec-title">
                <Code size={18} className="spec-icon-primary" /> TECHNICAL SKILLS
              </h3>
              <ul className="spec-points">
                {skillsData.categories.map(category => (
                  <li key={category.id}>
                    <strong>{category.title}</strong> · {category.skills.join(', ')}
                  </li>
                ))}
              </ul>
            </div>
            <div className="spec-card">
              <h3 className="spec-icon-row spec-title">
                <Award size={18} className="spec-icon-primary" /> CERTIFICATES
              </h3>
              <ul className="spec-points cv-certificates">
                {certificationsData.map(({ title, issuer, date }) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <span>{issuer} · {date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="resume-actions-row">
            <a
              href={personalInfo.resumePath}
              download="Aryaveer_Lohia_Resume.pdf"
              className="btn-modal-action primary"
            >
              <Download size={16} />
              <span>DOWNLOAD CV (PDF)</span>
            </a>
            <a href={`mailto:${personalInfo.socials.email}`} className="btn-modal-action secondary">
              <Mail size={16} />
              <span>EMAIL ME</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

