import React, { useState } from 'react';
import { projectsData } from '../data/portfolioData';
import ProjectCardVisual from './ProjectCardVisual';
import { ArrowUpRight } from 'lucide-react';

const filters = [
  ['all', 'All Projects'],
  ['engineering', 'Apps & Tools'],
  ['client', 'Client Work'],
].map(([id, label]) => ({
  id, label,
  projects: id === 'all' ? projectsData : projectsData.filter((p) => p.group === id),
}));

export default function Projects({ onSelectProject }) {
  const [filter, setFilter] = useState(filters[0]);

  return (
    <section id="projects" className="section-wrapper projects-section" aria-label="Selected Projects">
      <div className="section-header">
        <div className="section-num-tag">04 // ARCHIVE</div>
        <h2 className="section-title">FEATURED PROJECTS</h2>
        <p className="section-lead">
          Explore my internship work, open-source tools and client websites. Each project links to code or a case study on GitHub.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="projects-filter-bar">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`filter-btn ${filter === item ? 'active' : ''}`}
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item.label} ({String(item.projects.length).padStart(2, '0')})
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="projects-gallery-grid">
        {filter.projects.map((project, idx) => (
          <article key={project.id} className="project-gallery-card">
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
                <button
                  type="button"
                  className="read-case-study"
                  onClick={() => onSelectProject(project)}
                  aria-label={`View case study for ${project.title}`}
                >
                  VIEW CASE STUDY
                </button>
                <a
                  className="gallery-github-link"
                  href={project.githubUrl}
                  aria-label={`${project.title} on GitHub — ${project.githubLabel}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

