import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, Layers, Cpu, ShieldAlert } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import ProjectCardVisual from './ProjectCardVisual';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.title}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-tag-group">
            <span className="modal-tag">{project.tag}</span>
            <span className="modal-category">{project.category}</span>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="modal-body">
          {/* Visual Hero Banner */}
          <div className="modal-visual-banner">
            <ProjectCardVisual
              type={project.cardVisualType}
              image={project.image}
              title={project.title}
            />
          </div>

          <div className="modal-content-grid">
            {/* Left Detail Col */}
            <div className="modal-info-col">
              <h2 className="modal-project-title">{project.title}</h2>
              <p className="modal-project-sub">{project.subtitle}</p>

              <div className="modal-meta-row">
                <div className="modal-meta-item">
                  <span className="meta-label">ROLE:</span>
                  <span className="meta-value">{project.role}</span>
                </div>
              </div>

              <div className="modal-section-block">
                <h3 className="modal-section-title">PROJECT OVERVIEW</h3>
                <p className="modal-description-text">{project.description}</p>
              </div>

              <div className="modal-section-block">
                <h3 className="modal-section-title">KEY HIGHLIGHTS & ARCHITECTURE</h3>
                <ul className="modal-highlights-list">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="highlight-item">
                      <CheckCircle2 size={16} className="highlight-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Meta & Actions Col */}
            <div className="modal-sidebar-col">
              <div className="sidebar-card-box">
                <h4 className="box-title">TECH STACK</h4>
                <div className="tech-badges-wrap">
                  {project.techStack.map((tech, idx) => (
                    <span key={idx} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="sidebar-card-box links-box">
                <h4 className="box-title">VERIFIED ACCESS</h4>
                <div className="project-action-links">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-modal-action primary"
                    >
                      <span>VISIT LIVE WEBSITE</span>
                      <ExternalLink size={16} />
                    </a>
                  ) : (
                    <div className="status-banner in-progress">
                      <span className="status-dot"></span>
                      <span>Staging / Client Development Stage</span>
                    </div>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-modal-action secondary"
                    >
                      <span>VIEW ON GITHUB</span>
                      <GithubIcon size={16} />
                    </a>
                  ) : (
                    <div className="status-banner private">
                      <span>Client Proprietary Repository</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
