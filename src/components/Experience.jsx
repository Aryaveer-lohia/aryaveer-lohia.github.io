import React from 'react';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section-wrapper experience-section" aria-label="Work experience">
      <div className="section-header">
        <div className="section-num-tag">05 // EXPERIENCE</div>
        <h2 className="section-title">WORK EXPERIENCE</h2>
      </div>

      <div className="experience-timeline">
        {experienceData.map(({ role, company, period, type, contributions }, idx) => (
          <article key={company} className="timeline-item">
            <div className="timeline-marker" aria-hidden="true">
              <span className="marker-dot"></span>
              {idx < experienceData.length - 1 && <span className="marker-line"></span>}
            </div>

            <div className="timeline-card">
              <div className="timeline-card-header">
                <div>
                  <span className="exp-type-tag">{type}</span>
                  <h3 className="exp-role">{role}</h3>
                  <div className="exp-company">{company}</div>
                </div>
                <div className="exp-period-badge">
                  <Calendar size={14} className="calendar-icon" aria-hidden="true" />
                  <span>{period}</span>
                </div>
              </div>
              <ul className="exp-contributions">
                {contributions.map(({ label, url, detail }) => (
                  <li key={label}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {label} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    <p>{detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

