import React from 'react';
import { certificationsData } from '../data/portfolioData';
import { Award, Clock } from 'lucide-react';

export default function Certifications() {
  return (
    <section className="section-wrapper certifications-section" aria-label="Education and training">
      <div className="section-header">
        <div className="section-num-tag">06 // MILESTONES</div>
        <h2 className="section-title">EDUCATION &amp; TRAINING</h2>
      </div>

      <div className="certifications-grid">
        {certificationsData.milestones.map((item, idx) => (
          <div key={idx} className="cert-card">
            <div className="cert-card-top">
              <div className="cert-icon-box">
                <Award size={22} />
              </div>
              <span className="cert-status-badge">
                <Clock size={12} />
                <span>{item.status}</span>
              </span>
            </div>

            <h3 className="cert-title">{item.title}</h3>
            <div className="cert-meta-line">
              <span className="cert-issuer">{item.issuer}</span>
              <span className="cert-dot">•</span>
              <span className="cert-date">{item.date}</span>
            </div>

            <p className="cert-desc">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

