import React from 'react';
import { certificationsData } from '../data/portfolioData';
import { Award, ShieldAlert, Clock, Sparkles } from 'lucide-react';

export default function Certifications() {
  return (
    <section className="section-wrapper certifications-section" aria-label="Certifications & Academic Milestones">
      <div className="section-header">
        <div className="section-num-tag">06 // CREDENTIALS</div>
        <h2 className="section-title">CERTIFICATIONS &amp; MILESTONES</h2>
        <p className="section-lead">
          Strictly verified academic training, degree progression, and industry milestones.
        </p>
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

        {/* Clean Empty State Card for Future Verified Certifications */}
        <div className="cert-card future-state">
          <div className="cert-card-top">
            <div className="cert-icon-box future">
              <Sparkles size={22} />
            </div>
            <span className="cert-status-badge future">Upcoming</span>
          </div>

          <h3 className="cert-title">Upcoming Cybersecurity &amp; Cloud Certs</h3>
          <div className="cert-meta-line">
            <span className="cert-issuer">UPES / Industry Bodies</span>
            <span className="cert-dot">•</span>
            <span className="cert-date">2026 — 2027</span>
          </div>

          <p className="cert-desc">
            New certified credentials will be published here upon official examination completion and verification.
          </p>
        </div>
      </div>

      {/* Honest Policy Banner */}
      <div className="cert-policy-banner">
        <ShieldAlert size={16} className="policy-icon" />
        <span>
          Integrity Guarantee: Aryaveer lists only verified qualifications and genuine active coursework. No inflated claims or unverified certificates.
        </span>
      </div>
    </section>
  );
}

