import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { FileText, GraduationCap, MapPin, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function About({ onOpenResume, portalProgress = 0 }) {
  // Dimensional emergence styles:
  // As portalProgress approaches 1, About expands from behind the sculpture
  const sectionStyle = {
    opacity: portalProgress < 0.2 ? 0 : Math.min(1, (portalProgress - 0.2) * 1.35),
    transform: `perspective(1000px) translate3d(0, ${(1 - portalProgress) * 60}px, ${(1 - portalProgress) * -120}px) scale(${0.9 + portalProgress * 0.1})`,
    pointerEvents: portalProgress > 0.4 ? 'auto' : 'none',
    transition: 'opacity 0.12s linear, transform 0.12s linear'
  };

  return (
    <section
      id="about"
      className="section-wrapper about-section dimensional-portal-chamber"
      aria-label="About Aryaveer Lohia"
      style={sectionStyle}
    >
      {/* Decorative portal dimensional grid frame behind About */}
      <div className="portal-chamber-grid" aria-hidden="true" />

      <div className="section-header">
        <div className="section-num-tag">02 // PROFILE</div>
        <h2 className="section-title">ABOUT ME</h2>
        <p className="section-lead">
          Bridging interactive design, clean full stack architecture, and cybersecurity principles.
        </p>
      </div>

      <div className="about-grid">
        {/* Visual / Portrait Column */}
        <div className="about-visual-col">
          <div className="portrait-frame">
            <img
              src="./assets/aryaveer.png"
              alt="Aryaveer Lohia"
              className="portrait-img"
              loading="lazy"
            />
            <div className="portrait-badge">
              <span className="portrait-badge-dot"></span>
              <span>Aryaveer Lohia</span>
            </div>
          </div>

          <div className="about-quick-specs">
            <div className="spec-item">
              <MapPin size={16} className="spec-icon" />
              <span>UPES Dehradun / Gurugram</span>
            </div>
            <div className="spec-item">
              <GraduationCap size={16} className="spec-icon" />
              <span>B.Tech CSE — Cybersecurity ('29)</span>
            </div>
            <div className="spec-item">
              <ShieldCheck size={16} className="spec-icon" />
              <span>Full Stack &amp; Security Mindset</span>
            </div>
          </div>
        </div>

        {/* Narrative / Bio Column */}
        <div className="about-content-col">
          <div className="bio-card">
            <h3 className="bio-greeting">
              Crafting reliable software with an experimental eye.
            </h3>
            <p className="bio-paragraph">
              I am a Computer Science Engineering student specializing in <strong>Cybersecurity at UPES Dehradun</strong> (Class of 2029). Rather than treating code as abstract syntax, I view it as an interactive craft — transforming complex problems into fluid, accessible, and high-performance web products.
            </p>
            <p className="bio-paragraph">
              My educational grounding stems from <strong>Suncity School, Gurugram</strong>, where my focus in Science and Physical Education fostered a disciplined approach toward consistent effort, systematic problem-solving, and continuous learning.
            </p>
            <p className="bio-paragraph">
              Currently, I am a <strong>Full Stack Web Development Intern at Future Interns</strong> while actively building production client solutions including clinic web portals (such as <em>Healing Handz</em>) and organic startup architectures (<em>Gau Amrit Farms</em>).
            </p>

            <div className="academic-highlight-box">
              <div className="highlight-title">ACADEMIC FOUNDATION</div>
              <ul className="academic-list">
                {personalInfo.education.map((edu, idx) => (
                  <li key={idx} className="academic-item">
                    <CheckCircle2 size={16} className="academic-check" />
                    <div>
                      <strong>{edu.institution}</strong> — {edu.degree} ({edu.period})
                      <p className="academic-sub">{edu.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="about-actions">
              <button
                type="button"
                className="btn-download-resume"
                onClick={onOpenResume}
                aria-label="Download or view resume"
              >
                <FileText size={18} />
                <span>VIEW RESUME SPECIFICATION</span>
              </button>
            </div>
          </div>

          {/* Stat Badges */}
          <div className="about-stats-grid">
            <div className="stat-card">
              <span className="stat-num">1st Year</span>
              <span className="stat-label">CSE (Cybersecurity)</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">20+</span>
              <span className="stat-label">Projects & Experiments</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">100%</span>
              <span className="stat-label">Production Uptime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
