import React, { useState } from 'react';
import { ArrowUpRight, Code, Terminal, Shield, Database } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const icons = { Code, Terminal, Shield, Database };

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');
  const categories = skillsData.categories.filter(({ id }) => activeTab === 'all' || id === activeTab);

  return (
    <section id="skills" className="section-wrapper skills-section" aria-label="Technical skills">
      <div className="section-header">
        <div className="section-num-tag">03 // SKILLS</div>
        <h2 className="section-title">TECHNICAL SKILLS</h2>
      </div>

      <div className="skills-filter-tabs" role="group" aria-label="Filter skills">
        {[{ id: 'all', title: 'All skills' }, ...skillsData.categories].map(({ id, title }) => (
          <button
            key={id}
            type="button"
            className={`filter-tab ${activeTab === id ? 'active' : ''}`}
            aria-pressed={activeTab === id}
            onClick={() => setActiveTab(id)}
          >
            {title}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {categories.map(({ id, title, icon, skills, example, links }) => {
          const Icon = icons[icon];
          return (
            <article key={id} className="skill-category-card">
              <div className="category-header">
                <div className="category-icon-box"><Icon size={20} aria-hidden="true" /></div>
                <h3 className="category-title">{title}</h3>
              </div>
              <ul className="skills-pill-list">
                {skills.map(skill => <li key={skill} className="skill-item-pill">{skill}</li>)}
              </ul>
              <p className="skill-example">{example}</p>
              <div className="cv-links">
                {links.map(({ label, url }) => (
                  <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                    {label} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

