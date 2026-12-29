import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, User, Calendar, Tag } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import ProjectCardVisual from './ProjectCardVisual';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const ctx = project.context || {};

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Case study: ${project.title}`}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>

        {/* ── Modal Header ── */}
        <div className="modal-header">
          <div className="modal-tag-group">
            <span className="modal-tag">{project.tag}</span>
            <span className="modal-category">{project.category}</span>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project case study"
          >
            <X size={20} />
          </button>
        </div>

        {/* ── Scrollable Body ── */}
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

            {/* ── Left: Narrative ── */}
            <div className="modal-info-col">
              <h2 className="modal-project-title">{project.title}</h2>
              <p className="modal-project-sub">{project.subtitle}</p>

              {/* Context meta strip */}
              <div className="modal-meta-strip">
                {ctx.type && (
                  <div className="modal-meta-chip">
                    <Tag size={13} />
                    <span>{ctx.type}</span>
                  </div>
                )}
                {ctx.year && (
                  <div className="modal-meta-chip">
                    <Calendar size={13} />
                    <span>{ctx.year}</span>
                  </div>
                )}
                {ctx.status && (
                  <div className="modal-meta-chip">
                    <span className="status-live-dot"></span>
                    <span>{ctx.status}</span>
                  </div>
                )}
              </div>

              {/* My role */}
              <div className="modal-role-row">
                <User size={15} className="role-icon" />
                <span className="role-label">MY ROLE:</span>
                <span className="role-value">{project.role}</span>
              </div>

              {/* Project overview */}
              <div className="modal-section-block">
                <h3 className="modal-section-title">PROJECT OVERVIEW</h3>
                <p className="modal-description-text">{project.description}</p>
              </div>

              {/* My contribution */}
              {project.myContribution && (
                <div className="modal-section-block">
                  <h3 className="modal-section-title">MY CONTRIBUTION</h3>
                  <p className="modal-description-text">{project.myContribution}</p>
                </div>
              )}

              {/* Key highlights */}
              <div className="modal-section-block">
                <h3 className="modal-section-title">KEY HIGHLIGHTS</h3>
                <ul className="modal-highlights-list">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="highlight-item">
                      <CheckCircle2 size={15} className="highlight-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ── Right: Sidebar ── */}
            <div className="modal-sidebar-col">

              {/* Tech stack */}
              <div className="sidebar-card-box">
                <h4 className="box-title">TECH STACK</h4>
                <div className="tech-badges-wrap">
                  {project.techStack.map((tech, idx) => (
                    <span key={idx} className="tech-chip">{tech}</span>
                  ))}
                </div>
              </div>

              {/* Links / status */}
              <div className="sidebar-card-box links-box">
                <h4 className="box-title">ACCESS</h4>
                <div className="project-action-links">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-modal-action primary"
                    >
                      <span>VISIT LIVE WEBSITE</span>
                      <ExternalLink size={15} />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn-modal-action ${project.liveUrl ? 'secondary' : 'primary'}`}
                  >
                    <span>{project.githubLabel}</span>
                    <GithubIcon size={15} />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
