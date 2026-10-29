import React, { useState } from 'react';
import { projectsData } from '../data/portfolioData';
import ProjectCardVisual from './ProjectCardVisual';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

export default function Projects({ onSelectProject }) {
  const [filter, setFilter] = useState('all');

  const filteredProjects = projectsData.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'client') return p.category.toLowerCase().includes('client') || p.category.toLowerCase().includes('startup');
    if (filter === 'college') return p.category.toLowerCase().includes('college') || p.category.toLowerCase().includes('cybersecurity');
    return true;
  });

  return (
    <section id="projects" className="section-wrapper projects-section" aria-label="Selected Projects">
      <div className="section-header">
        <div className="section-num-tag">04 // ARCHIVE</div>
        <h2 className="section-title">FEATURED PROJECTS</h2>
        <p className="section-lead">
          Selected client web platforms and academic research applications crafted with performance and precision.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="projects-filter-bar">
        <button
          type="button"
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Works (04)
        </button>
        <button
          type="button"
          className={`filter-btn ${filter === 'client' ? 'active' : ''}`}
          onClick={() => setFilter('client')}
        >
          Client Solutions (02)
        </button>
        <button
          type="button"
          className={`filter-btn ${filter === 'college' ? 'active' : ''}`}
          onClick={() => setFilter('college')}
        >
          College &amp; Research (02)
        </button>
      </div>

      {/* Projects Grid */}
      <div className="projects-gallery-grid">
        {filteredProjects.map((project, idx) => (
          <article
            key={project.id}
            className="project-gallery-card"
            onClick={() => onSelectProject(project)}
            tabIndex={0}
            role="button"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(project);
              }
            }}
          >
            <div className="gallery-card-media">
              <ProjectCardVisual
                type={project.cardVisualType}
                image={project.image}
                title={project.title}
              />
              <div className="card-badge-tag">{project.tag}</div>
            </div>

            <div className="gallery-card-content">
              <div className="card-category-row">
                <span className="card-category-text">{project.category}</span>
                <span className="card-index-num">0{idx + 1}</span>
              </div>

              <h3 className="gallery-card-title">{project.title}</h3>
              <p className="gallery-card-sub">{project.subtitle}</p>

              <div className="gallery-card-tech">
                {project.techStack.slice(0, 3).map((t, i) => (
                  <span key={i} className="mini-chip">
                    {t}
                  </span>
                ))}
                {project.techStack.length > 3 && (
                  <span className="mini-chip extra">+{project.techStack.length - 3}</span>
                )}
              </div>

              <div className="gallery-card-footer">
                <span className="read-case-study">VIEW CASE STUDY</span>
                <div className="arrow-circle">
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

