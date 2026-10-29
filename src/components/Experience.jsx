import React from 'react';
import { experienceData } from '../data/portfolioData';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="section-wrapper experience-section" aria-label="Experience & Journey">
      <div className="section-header">
        <div className="section-num-tag">05 // TRAJECTORY</div>
        <h2 className="section-title">EXPERIENCE &amp; JOURNEY</h2>
        <p className="section-lead">
          Verified roles, active internships, and freelance engineering engagements.
        </p>
      </div>

      <div className="experience-timeline">
        {experienceData.map((exp, idx) => (
          <div key={idx} className="timeline-item">
            <div className="timeline-marker">
              <span className="marker-dot"></span>
              {idx < experienceData.length - 1 && <span className="marker-line"></span>}
            </div>

            <div className="timeline-card">
              <div className="timeline-card-header">
                <div>
                  <span className="exp-type-tag">{exp.type}</span>
                  <h3 className="exp-role">{exp.role}</h3>
                  <div className="exp-company-row">
                    <span className="exp-company">{exp.company}</span>
                  </div>
                </div>

                <div className="exp-period-badge">
                  <Calendar size={14} className="calendar-icon" />
                  <span>{exp.period}</span>
                </div>
              </div>

              <p className="exp-description">{exp.description}</p>

              <div className="exp-badges-row">
                {exp.badges.map((b, bIdx) => (
                  <span key={bIdx} className="exp-badge">
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

