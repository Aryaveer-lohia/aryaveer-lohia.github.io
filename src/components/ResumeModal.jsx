import React, { useEffect } from 'react';
import { X, Download, Mail, ExternalLink, ShieldCheck, GraduationCap, Briefcase } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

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
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Resume Specification">
      <div className="modal-card resume-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-tag-group">
            <span className="modal-tag">VERIFIED CV SPECIFICATION</span>
            <span className="modal-category">ACADEMIC &amp; ENGINEERING</span>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body resume-modal-body">
          <div className="resume-header-block">
            <h2 className="resume-name">{personalInfo.name}</h2>
            <p className="resume-headline">
              B.Tech Computer Science (Cybersecurity) @ UPES Dehradun • Full Stack Web Developer Intern @ Future Interns
            </p>
          </div>

          <div className="resume-spec-grid">
            <div className="spec-card">
              <div className="spec-icon-row">
                <GraduationCap size={18} className="spec-icon-primary" />
                <span className="spec-title">EDUCATION</span>
              </div>
              <ul className="spec-points">
                <li>
                  <strong>UPES Dehradun:</strong> B.Tech Computer Science Engineering (Specialization in Cybersecurity), 2025 — 2029.
                </li>
                <li>
                  <strong>Suncity School, Gurugram:</strong> Science &amp; Physical Education, Class of 2025.
                </li>
              </ul>
            </div>

            <div className="spec-card">
              <div className="spec-icon-row">
                <Briefcase size={18} className="spec-icon-primary" />
                <span className="spec-title">EXPERIENCE &amp; CLIENT WORK</span>
              </div>
              <ul className="spec-points">
                <li>
                  <strong>Future Interns:</strong> Full Stack Web Development Intern (Current hands-on training).
                </li>
                <li>
                  <strong>Healing Handz:</strong> Physical therapy web platform &amp; custom administrative CMS portal (Live: healinghandz.com).
                </li>
                <li>
                  <strong>Gau Amrit Farms:</strong> Organic dairy startup commerce &amp; subscription platform.
                </li>
              </ul>
            </div>
          </div>

          <div className="resume-doc-status-box">
            <ShieldCheck size={20} className="shield-icon" />
            <div className="doc-status-text">
              <strong>Official Document Location:</strong> <code>{personalInfo.resumePath}</code>
              <p>
                To maintain verified academic records, updated semester transcripts and full PDF resumes can also be directly requested via email.
              </p>
            </div>
          </div>

          <div className="resume-actions-row">
            <a
              href={personalInfo.resumePath}
              download="Aryaveer_Lohia_Resume.pdf"
              className="btn-modal-action primary"
            >
              <Download size={16} />
              <span>DOWNLOAD RESUME PDF</span>
            </a>

            <a
              href={`mailto:${personalInfo.socials.email}?subject=${encodeURIComponent(
                'Resume / Transcript Request for Aryaveer Lohia'
              )}`}
              className="btn-modal-action secondary"
            >
              <Mail size={16} />
              <span>REQUEST LATEST TRANSCRIPT</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

