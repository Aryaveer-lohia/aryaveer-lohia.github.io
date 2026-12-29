import React from 'react';
import { Award } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certificates" className="section-wrapper certifications-section" aria-labelledby="certificates-title">
      <div className="section-header">
        <div className="section-num-tag">06 // CREDENTIALS</div>
        <h2 id="certificates-title" className="section-title">CERTIFICATES</h2>
      </div>
      <div className="certifications-grid">
        {certificationsData.map(({ title, issuer, date }) => (
          <article key={title} className="cert-card">
            <div className="cert-card-top">
              <div className="cert-icon-box"><Award size={22} aria-hidden="true" /></div>
              <span className="cert-date">{date}</span>
            </div>
            <h3 className="cert-title">{title}</h3>
            <p className="cert-issuer">{issuer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

