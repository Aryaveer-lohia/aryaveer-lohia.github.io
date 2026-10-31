import React, { useRef } from 'react';
import ThreeHeroScene from './ThreeHeroScene';
import TerminalCard from './TerminalCard';
import FeaturedStrip from './FeaturedStrip';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import { Mail, ArrowUpRight, Sparkles } from 'lucide-react';

export default function Hero({ onSelectProject, portalProgress = 0, onNavigate }) {
  const scrollTo = (id) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Dimensional transformation styles linked to portalProgress
  // Upper hero content recedes as user approaches About portal
  const leftColStyle = {
    opacity: Math.max(0.1, 1 - portalProgress * 1.5),
    transform: `translate3d(-${portalProgress * 40}px, -${portalProgress * 20}px, 0)`,
    transition: 'opacity 0.15s ease-out, transform 0.15s ease-out'
  };

  const rightColStyle = {
    opacity: Math.max(0.1, 1 - portalProgress * 1.5),
    transform: `translate3d(${portalProgress * 40}px, -${portalProgress * 20}px, 0)`,
    transition: 'opacity 0.15s ease-out, transform 0.15s ease-out'
  };

  const centerColStyle = {
    transform: `scale(${1 + portalProgress * 0.25})`,
    transition: 'transform 0.15s ease-out'
  };

  return (
    <section id="home" className="hero-section" aria-label="Hero Section">
      {/* Full-Hero Decoupled 3D Stage: Expanded across entire hero viewport so sculpture can freely rotate and drift without rectangular boundary clipping */}
      <div className="hero-three-stage" aria-hidden="true">
        <ThreeHeroScene portalProgress={portalProgress} />
      </div>

      {/* Delicate Architectural Background Crosshair Annotations */}
      <div
        className="hero-crosshairs-bg"
        aria-hidden="true"
        style={{
          opacity: Math.max(0.1, 1 - portalProgress * 1.5)
        }}
      >
        <div className="crosshair-marker marker-1">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.2">
            <line x1="12" y1="2" x2="12" y2="22" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
          </svg>
        </div>

        <div className="crosshair-marker marker-2">
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1">
            <line x1="10" y1="2" x2="10" y2="18" />
            <line x1="2" y1="10" x2="18" y2="10" />
          </svg>
        </div>

        <div className="crosshair-marker marker-3">
          <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1">
            <line x1="10" y1="3" x2="10" y2="17" />
            <line x1="3" y1="10" x2="17" y2="10" />
          </svg>
        </div>

        <div className="crosshair-marker marker-4">
          <span className="diamond-tick">✦</span>
        </div>
      </div>

      {/* Left Sidebar Accent Column */}
      <aside
        className="hero-sidebar-left"
        aria-label="Quick Links & Status"
        style={{
          opacity: Math.max(0.2, 1 - portalProgress * 1.5)
        }}
      >
        <div className="sidebar-top-status">
          <span className="live-dot" title="Available now"></span>
          <span className="sidebar-line"></span>
        </div>

        <div className="sidebar-quote-mark">“</div>

        <div className="sidebar-socials">
          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-social-link"
            aria-label="GitHub Profile"
          >
            <GithubIcon size={16} />
          </a>
          <a
            href={personalInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-social-link"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon size={16} />
          </a>
          {personalInfo.socials.instagram && (
            <a
              href={personalInfo.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="sidebar-social-link"
              aria-label="Instagram Profile"
            >
              <InstagramIcon size={16} />
            </a>
          )}
          <a
            href={`mailto:${personalInfo.socials.email}`}
            className="sidebar-social-link"
            aria-label="Send Direct Email"
          >
            <Mail size={16} />
          </a>
        </div>

        <div className="sidebar-soundwave" aria-hidden="true">
          <svg viewBox="0 0 24 90" fill="none" className="soundwave-svg">
            <path
              d="M12 0 V25 M12 25 L8 30 L16 35 L4 42 L20 48 L8 55 L16 62 L12 67 V90"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="bottom-scroll-cue" aria-hidden="true">
          <span className="cue-text">SCROLL TO<br />EXPLORE</span>
          <span className="cue-dot"></span>
        </div>
      </aside>

      {/* Main 3-Column Hero Layout */}
      <div className="hero-main-layout">
        {/* Left Column: Big Editorial Headline & CTA */}
        <div className="hero-col-left" style={leftColStyle}>
          <div className="hero-intro-pill">
            <span className="pill-greeting">HEY, I'M</span>
            <span className="pill-name-tag">
              ARYAVEER LOHIA <span className="pill-star">✦</span>
            </span>
          </div>

          <h1 className="hero-headline">
            <span className="headline-line line-1">I DESIGN</span>
            <span className="headline-line line-2">&amp; CODE</span>
            <span className="headline-line line-3 accent-word">EXPERIENCES</span>
          </h1>

          <p className="hero-description">
            Full Stack Web Developer crafting immersive digital experiences with clean code and creative interactions.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="btn-primary-pill"
              aria-label="View Projects"
            >
              <span>VIEW WORK</span>
              <ArrowUpRight size={17} className="btn-icon" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="btn-secondary-pill"
              aria-label="Contact Aryaveer"
            >
              <span>CONTACT ME</span>
              <Sparkles size={15} className="btn-icon star" />
            </button>
          </div>
        </div>

        {/* Center Column: Structural spacer preserving 3-column layout proportions */}
        <div className="hero-col-center" style={centerColStyle} aria-label="Interactive 3D Artpiece" />

        {/* Right Column: Freelance Availability, Stamp, Avatars & Terminal */}
        <div className="hero-col-right" style={rightColStyle}>
          <div className="hero-right-header">
            <div className="availability-badge">
              <span className="avail-dot">•</span>
              <span className="avail-text">AVAILABLE FOR FREELANCE</span>
            </div>

            <h2 className="invitation-text">
              LET'S BUILD<br />SOMETHING EPIC
            </h2>

            <div className="hand-drawn-arrow" aria-hidden="true">
              <svg viewBox="0 0 130 45" fill="none" className="arrow-doodle-svg">
                <path
                  d="M12 18 C 50 6, 88 32, 115 20"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M102 14 L116 20 L105 28"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <div className="completed-projects-row">
            <div className="avatar-stack" aria-hidden="true">
              <div className="avatar-circle av-1">
                <img src="./assets/aryaveer.png" alt="" />
              </div>
              <div className="avatar-circle av-2">
                <span className="av-init">HH</span>
              </div>
              <div className="avatar-circle av-3">
                <span className="av-init">GA</span>
              </div>
            </div>
            <div className="projects-count-meta">
              <span className="count-number">20+</span>
              <span className="count-label">PROJECTS<br />COMPLETED</span>
            </div>
          </div>

          <div className="stamp-badge-container" aria-hidden="true">
            <div className="rotating-stamp">
              <svg viewBox="0 0 100 100" className="stamp-text-svg">
                <path
                  id="stampCirclePath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  fill="none"
                />
                <text fontSize="8.2" letterSpacing="2.2" fill="currentColor">
                  <textPath href="#stampCirclePath">
                    • AVAILABLE WORLDWIDE • AVAILABLE WORLDWIDE
                  </textPath>
                </text>
              </svg>
              <div className="stamp-center-globe">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <circle cx="12" cy="12" r="9" />
                  <ellipse cx="12" cy="12" rx="4" ry="9" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                </svg>
              </div>
            </div>
          </div>

          <div className="hero-terminal-wrapper">
            <TerminalCard />
          </div>
        </div>
      </div>

      {/* Featured Projects Strip: Fully preserved in DOM flow, never hidden or sinking */}
      <FeaturedStrip onSelectProject={onSelectProject} onNavigate={onNavigate} />
    </section>
  );
}
