import React, { useState } from 'react';
import { skillsData } from '../data/portfolioData';
import { Code, Terminal, Shield, Cpu, CheckCircle } from 'lucide-react';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const iconMap = {
    Code: <Code size={20} />,
    Terminal: <Terminal size={20} />,
    Shield: <Shield size={20} />,
    Cpu: <Cpu size={20} />
  };

  const filteredCategories =
    activeTab === 'all'
      ? skillsData.categories
      : skillsData.categories.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="section-wrapper skills-section" aria-label="Skills & Technologies">
      <div className="section-header">
        <div className="section-num-tag">03 // CAPABILITIES</div>
        <h2 className="section-title">SKILLS &amp; TECHNOLOGIES</h2>
        <p className="section-lead">
          Strictly verified technical stack derived from active codebases, production deployments, and coursework.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="skills-filter-tabs">
        <button
          type="button"
          className={`filter-tab ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All Domains
        </button>
        {skillsData.categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`filter-tab ${activeTab === cat.id ? 'active' : ''}`}
            onClick={() => setActiveTab(cat.id)}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="skills-grid">
        {filteredCategories.map((category) => (
          <div key={category.id} className="skill-category-card">
            <div className="category-header">
              <div className="category-icon-box">{iconMap[category.icon]}</div>
              <h3 className="category-title">{category.title}</h3>
            </div>

            <div className="skills-pill-list">
              {category.skills.map((skill, sIdx) => (
                <div key={sIdx} className="skill-item-pill">
                  <span className="skill-name">{skill.name}</span>
                  <span className={`skill-level-badge level-${skill.level.toLowerCase()}`}>
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Verification Footer Note */}
      <div className="skills-verification-note">
        <CheckCircle size={16} className="note-check-icon" />
        <span>
          Data Policy: Every technology shown is actively used across Aryaveer's personal GitHub repositories, client platforms, or university studies.
        </span>
      </div>
    </section>
  );
}

