import React from 'react';
import { projectsData } from '../data/portfolioData';
import ProjectCardVisual from './ProjectCardVisual';
import { ArrowUpRight } from 'lucide-react';

export default function FeaturedStrip({ onSelectProject, onNavigate }) {
  const scrollToProjects = () => {
    if (onNavigate) {
      onNavigate('projects');
    } else {
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="featured-strip-wrapper" aria-label="Featured Projects Strip">
      <div className="strip-container">
        {/* Strip Header: FEATURED PROJECTS — (04) */}
        <div className="strip-header">
          <span className="strip-label">FEATURED PROJECTS</span>
          <span className="strip-dash">—</span>
          <span className="strip-count">(04)</span>
        </div>

        <div className="strip-grid">
          {projectsData.map((project, idx) => (
            <article
              key={project.id}
              className="strip-card"
              onClick={() => onSelectProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              aria-label={`View details for ${project.title}`}
            >
              <div className="strip-card-media">
                <ProjectCardVisual
                  type={project.cardVisualType}
                  image={project.image}
                  title={project.title}
                />
                <div className="strip-card-overlay">
                  <div className="strip-card-info">
                    <h3 className="strip-card-title">{project.title}</h3>
                    <div className="strip-card-sub-line">
                      <span className="sub-dash">— —</span>
                    </div>
                  </div>
                  <div className="strip-card-hover-arrow">
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* View All Projects Circular Pill Button */}
          <div className="strip-view-all-box">
            <button
              type="button"
              onClick={scrollToProjects}
              className="view-all-pill-btn"
              aria-label="View all projects in gallery"
            >
              <span className="view-all-text">VIEW ALL<br />PROJECTS</span>
              <div className="view-all-icon-circle">
                <ArrowUpRight size={18} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
